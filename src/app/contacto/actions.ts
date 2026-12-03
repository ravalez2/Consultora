"use server";

import nodemailer from "nodemailer";
import { site } from "@/lib/site";

export type EstadoContacto = {
  ok: boolean;
  mensaje: string;
  errores?: Partial<Record<"nombre" | "email" | "mensaje", string>>;
  valores?: Record<string, string>;
};

const limpiar = (v: FormDataEntryValue | null, max: number) =>
  String(v ?? "").trim().slice(0, max);

export async function enviarContacto(
  _prev: EstadoContacto | null,
  formData: FormData,
): Promise<EstadoContacto> {
  // Campo trampa para bots: las personas no lo ven ni lo llenan.
  if (limpiar(formData.get("sitio_web"), 200)) {
    return { ok: true, mensaje: "Mensaje enviado. Te responderemos dentro de 1 día hábil." };
  }

  const nombre = limpiar(formData.get("nombre"), 120);
  const email = limpiar(formData.get("email"), 200);
  const empresa = limpiar(formData.get("empresa"), 160);
  const sitio = limpiar(formData.get("url"), 300);
  const servicio = limpiar(formData.get("servicio"), 120);
  const mensaje = limpiar(formData.get("mensaje"), 4000);

  const valores = { nombre, email, empresa, url: sitio, servicio, mensaje };
  const errores: EstadoContacto["errores"] = {};
  if (!nombre) errores.nombre = "Escribe tu nombre.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errores.email = "Escribe un email válido, como nombre@empresa.cl.";
  if (mensaje.length < 10) errores.mensaje = "Cuéntanos en al menos una frase qué necesitas.";
  if (Object.keys(errores).length) {
    return { ok: false, mensaje: "Revisa los campos marcados.", errores, valores };
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error("Formulario de contacto: faltan variables SMTP_HOST, SMTP_USER o SMTP_PASS.");
    return {
      ok: false,
      mensaje: `El formulario aún no está conectado al correo. Escríbenos directo a ${site.email}.`,
      valores,
    };
  }

  const port = Number(SMTP_PORT ?? 465);
  const transporte = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  try {
    await transporte.sendMail({
      from: `"${site.name} web" <${SMTP_USER}>`,
      to: CONTACT_TO ?? site.email,
      replyTo: `"${nombre}" <${email}>`,
      subject: `Nuevo contacto web: ${nombre}${empresa ? ` (${empresa})` : ""}`,
      text: [
        `Nombre: ${nombre}`,
        `Email: ${email}`,
        `Empresa: ${empresa || "-"}`,
        `Sitio web: ${sitio || "-"}`,
        `Servicio de interés: ${servicio || "-"}`,
        "",
        mensaje,
      ].join("\n"),
    });
  } catch (e) {
    console.error("Formulario de contacto: error al enviar", e);
    return {
      ok: false,
      mensaje: `No pudimos enviar el mensaje. Inténtalo de nuevo o escríbenos a ${site.email}.`,
      valores,
    };
  }

  return { ok: true, mensaje: "Mensaje enviado. Te responderemos dentro de 1 día hábil." };
}
