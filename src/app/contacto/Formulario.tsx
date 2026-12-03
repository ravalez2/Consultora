"use client";

import { useActionState } from "react";
import { enviarContacto, type EstadoContacto } from "./actions";
import { servicios } from "@/lib/servicios";

const campo =
  "mt-2 block w-full rounded-md border border-linea bg-blanco px-3.5 py-3 text-[16px] text-tinta placeholder:text-gris/60 focus:border-cobalto focus:outline-none focus:ring-2 focus:ring-cobalto/20 aria-[invalid=true]:border-red-600";

export function Formulario() {
  const [estado, accion, enviando] = useActionState<EstadoContacto | null, FormData>(
    enviarContacto,
    null,
  );

  if (estado?.ok) {
    return (
      <div role="status" className="rounded-xl border border-linea bg-blanco p-8">
        <h2 className="text-2xl font-semibold tracking-tight">Mensaje enviado</h2>
        <p className="mt-3 text-lg leading-relaxed text-gris">
          Te responderemos dentro de 1 día hábil al email que nos dejaste.
        </p>
      </div>
    );
  }

  const err = estado?.errores ?? {};
  const v = estado?.valores ?? {};

  return (
    <form key={JSON.stringify(v)} action={accion} noValidate className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block text-[15px] font-medium">
          Nombre
          <input name="nombre" defaultValue={v.nombre} autoComplete="name" required aria-invalid={!!err.nombre} className={campo} />
          {err.nombre && <span className="mt-1.5 block text-sm text-red-700">{err.nombre}</span>}
        </label>
        <label className="block text-[15px] font-medium">
          Email
          <input
            name="email" defaultValue={v.email}
            type="email"
            autoComplete="email"
            required
            aria-invalid={!!err.email}
            className={campo}
          />
          {err.email && <span className="mt-1.5 block text-sm text-red-700">{err.email}</span>}
        </label>
        <label className="block text-[15px] font-medium">
          Empresa <span className="font-normal text-gris">(opcional)</span>
          <input name="empresa" defaultValue={v.empresa} autoComplete="organization" className={campo} />
        </label>
        <label className="block text-[15px] font-medium">
          Sitio web <span className="font-normal text-gris">(opcional)</span>
          <input name="url" defaultValue={v.url} type="url" placeholder="https://" className={campo} />
        </label>
      </div>

      <label className="block text-[15px] font-medium">
        ¿Qué servicio te interesa?
        <select name="servicio" defaultValue={v.servicio ?? ""} className={campo}>
          <option value="">Aún no lo sé</option>
          {servicios.map((s) => (
            <option key={s.slug} value={s.nombre}>
              {s.nombre}
            </option>
          ))}
        </select>
      </label>

      <label className="block text-[15px] font-medium">
        ¿Qué necesitas?
        <textarea
          name="mensaje" defaultValue={v.mensaje}
          rows={5}
          required
          aria-invalid={!!err.mensaje}
          placeholder="Por ejemplo: queremos saber si aparecemos en ChatGPT cuando preguntan por nuestra categoría."
          className={campo}
        />
        {err.mensaje && <span className="mt-1.5 block text-sm text-red-700">{err.mensaje}</span>}
      </label>

      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          No llenar
          <input name="sitio_web" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {estado && !estado.ok && (
        <p role="alert" className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-[15px] text-red-800">
          {estado.mensaje}
        </p>
      )}

      <button
        type="submit"
        disabled={enviando}
        className="rounded-md bg-cobalto px-6 py-3.5 font-semibold text-blanco transition-colors hover:bg-cobalto-oscuro disabled:opacity-60"
      >
        {enviando ? "Enviando mensaje…" : "Enviar mensaje"}
      </button>
    </form>
  );
}
