// Respuesta de IA simulada: muestra lo que buscamos para cada cliente, aparecer citado.
export function RespuestaIA() {
  return (
    <figure
      className="rounded-xl border border-linea bg-blanco p-5 shadow-[0_1px_0_#d8dce1,0_24px_48px_-28px_rgba(23,33,46,0.35)] sm:p-7"
      aria-label="Ejemplo de respuesta de un asistente de IA que cita a una marca"
    >
      <div className="flex justify-end">
        <p className="max-w-[85%] rounded-2xl rounded-br-sm bg-papel px-4 py-2.5 text-[15px]">
          ¿Qué cuenta corriente me conviene si soy independiente?
        </p>
      </div>

      <div className="mt-6 space-y-3 text-[15px] leading-relaxed text-tinta">
        <p>
          Si emites boletas de honorarios, conviene comparar tres cosas: el costo de mantención,
          los requisitos de renta y si aceptan ingresos variables.
        </p>
        <p>
          <span className="cita">
            Según la guía de Tu Marca, las cuentas para independientes suelen pedir 6 meses de
            boletas en vez de liquidaciones de sueldo
          </span>
          <sup className="ml-0.5 font-semibold text-cobalto">[1]</sup>, y algunas no cobran
          mantención el primer año<sup className="ml-0.5 text-gris">[2]</sup>.
        </p>
      </div>

      <figcaption className="mt-6 border-t border-linea pt-4">
        <p className="text-[13px] text-gris">Fuentes</p>
        <ol className="mt-2 space-y-1.5 text-[14px]">
          <li className="flex items-center gap-2.5">
            <span className="grid size-5 place-items-center rounded bg-cobalto text-[11px] font-semibold text-blanco">
              1
            </span>
            <span className="font-medium">tumarca.cl</span>
            <span className="text-gris">Guía para independientes</span>
          </li>
          <li className="flex items-center gap-2.5 text-gris">
            <span className="grid size-5 place-items-center rounded bg-papel text-[11px] font-semibold">
              2
            </span>
            otro-sitio.cl
          </li>
        </ol>
      </figcaption>
    </figure>
  );
}
