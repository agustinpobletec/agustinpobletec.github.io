import QuordixWorkHero from "@/components/ui/quordix-work-hero";
import { GlassmorphismPortfolioBlock } from "@/components/ui/glassmorphism-portfolio-block-shadcnui";
import { Timeline } from "@/components/ui/timeline";
import { Marquee } from "@/components/ui/marquee";
import { MagicCard } from "@/components/ui/magic-card";

type Project = {
  year: string;
  title: string;
  summary: string;
  status: string;
  tone: "on" | "wip" | "off";
  body: string;
  points: string[];
  stack: string;
  link?: { label: string; href: string };
};

const projects: Project[] = [
  {
    year: "2026",
    title: "Plataforma de socios, Asociación La Reina",
    summary: "Trabajo remunerado para un cliente real, en uso desde abril.",
    status: "En producción",
    tone: "on",
    body:
      "La asociación llevaba sus socios en planillas que no cuadraban entre sí. Construí el sistema que los reemplaza: una API en Django, un portal en React con una vista distinta para cada cargo de la directiva, y procesos de migración que dejaron más de 500 socios y 11 períodos en una sola base de datos.",
    points: [
      "Inicio de sesión con JWT y segundo factor (TOTP) para quienes administran.",
      "Registro de auditoría y traspaso controlado de datos entre períodos.",
      "Lo desplegué yo: servidor propio con Docker, Dokploy y Traefik, y el frontend en Vercel.",
    ],
    stack: "Python, Django REST Framework, PostgreSQL, React, TypeScript y Vite.",
  },
  {
    year: "2026",
    title: "PX100, clasificador de residuos con visión artificial",
    summary: "Un brazo robótico que ve, calcula y agarra.",
    status: "Prototipo",
    tone: "wip",
    body:
      "Proyecto del liceo en equipo: mi compañero hizo la cinta transportadora y yo la parte que ve y decide. Una cámara de profundidad Intel RealSense detecta cada objeto, el programa traduce su posición a coordenadas del brazo Interbotix PX100 y orienta la pinza para tomarlo por su lado corto.",
    points: [
      "Calibración cámara-robot y corrección de la fórmula de orientación de la pinza.",
      "Reorientación automática cuando un agarre falla.",
      "Diseñé y armé el soporte de MDF que fija la cámara sobre el brazo, con varillas roscadas 1/4-20.",
      "En simulación, el éxito subió de entre 23 y 37 % a un promedio de 83,5 %.",
    ],
    stack: "Python, OpenCV, Intel RealSense D415, Raspberry Pi 4 y Linux.",
  },
  {
    year: "2026",
    title: "Hebra Norte",
    summary: "Tienda online para Chile, pensada para partir con costo cero.",
    status: "Prelanzamiento",
    tone: "wip",
    body:
      "Mi proyecto de emprendimiento. Definí el modelo, la arquitectura y el recorrido de compra, y coordiné el desarrollo con agentes de IA. La tienda cotiza el despacho según la comuna y tiene un panel para gestionar pedidos.",
    points: [
      "Catálogo, carrito, checkout y panel de administración servidos desde un Cloudflare Worker.",
      "Lista para conectar pagos con Flow.",
      "52 de 52 pruebas automáticas y los 16 pasos del recorrido de compra aprobados.",
    ],
    stack: "JavaScript, Node.js y Cloudflare Workers.",
    link: { label: "Ver la tienda", href: "https://hebra-norte.agustin-poblete-c09.workers.dev/" },
  },
  {
    year: "2026",
    title: "Scrapline Tycoon",
    summary: "Un juego de Roblox sobre una planta de reciclaje de chatarra.",
    status: "En desarrollo",
    tone: "off",
    body:
      "Los jugadores construyen la planta, mueven chatarra por cintas transportadoras, la procesan y desbloquean nuevas líneas de producción. La primera etapa ya se puede jugar en Roblox Studio.",
    points: [
      "Servidor autoritativo: la economía y el progreso se calculan en el servidor, no en el cliente.",
      "Modelos 3D hechos en Blender y código versionado fuera de Roblox con Rojo.",
      "Desarrollado coordinando 11 agentes de IA, cada uno con su especialidad.",
    ],
    stack: "Luau, Roblox Studio, Rojo y Blender.",
  },
  {
    year: "2026",
    title: "Agent Runner y mi entorno de agentes",
    summary: "Las herramientas que uso para programar con IA.",
    status: "En uso",
    tone: "on",
    body:
      "Programo con varios agentes que se reparten la implementación, las pruebas y la revisión. Agent Runner es el orquestador que escribí para eso: lanza Claude Code sin interfaz, guarda cada tarea en SQLite y la detiene si se pasa de tiempo o de presupuesto.",
    points: [
      "Máquina de estados validada, reintentos y recuperación ante fallos.",
      "Línea de comandos para pausar, reanudar y revisar cada tarea.",
      "Servidor propio con Hermes Agent y FreeLLMAPI en Docker para probar modelos de OpenRouter y DeepSeek.",
    ],
    stack: "Python, SQLite, Docker, Claude Code y MCP.",
  },
];

const bench = [
  { t: "Conteo industrial de piezas", d: "Un PLC Siemens S7-1200 (CPU 1214C) cuenta piezas metálicas con un sensor inductivo y lo muestra en una pantalla HMI. Programado en Ladder con TIA Portal V14." },
  { t: "Servidor en una Raspberry Pi", d: "Debian y Pi-hole filtrando el DNS de toda la casa, con más de 76 000 dominios bloqueados." },
  { t: "Robot manejado desde el navegador", d: "Firmware en C++ para ESP32: crea su propia red Wi-Fi, sirve la página de control y regula la velocidad de los motores por WebSocket y PWM en tiempo real." },
  { t: "Control de acceso con RFID", d: "Cerradura con Arduino Mega, lector de tarjetas, teclado y pantalla LCD." },
  { t: "Contador sin microcontrolador", d: "Contador de décadas en placa perforada con integrados TTL (74LS90, 74LS47) y antirrebote del pulsador hecho con compuertas NAND (74LS00)." },
  { t: "Robot de dos ruedas", d: "Arduino Uno con driver L298N, controlado por Bluetooth." },
  { t: "Lógica PLC con LOGO! y S7-1200", d: "Ejercicios de automatización industrial: secuencias, entradas y salidas, y un sistema de tres puertas controlado por PLC." },
  { t: "Generador de ondas", d: "Circuito con alimentación simétrica de ±12 V y 5 V desde adaptador y baterías, con referencia de tierra común." },
  { t: "Soporte para cámara de profundidad", d: "Estructura en MDF de 15 mm con varillas roscadas para montar la Intel RealSense D415 del proyecto PX100." },
];

const toolsSoftware = ["Python", "Django", "Django REST Framework", "Node.js", "PostgreSQL", "React", "TypeScript", "Vite", "Next.js", "Tailwind", "Docker", "Linux", "Traefik", "Cloudflare Workers", "Vercel"];
const toolsHardware = ["Claude Code", "Codex", "MCP", "OpenRouter", "OpenCV", "Intel RealSense", "ESP32", "Arduino", "Raspberry Pi", "PLC Siemens", "Siemens LOGO!", "TIA Portal", "Ladder", "C++", "Luau", "Blender"];

const journey = [
  {
    title: "2027",
    content: (
      <div className="max-w-xl">
        <p className="mb-2 text-lg font-semibold text-neutral-900">Egreso de Electrónica y Automatización Industrial</p>
        <p className="text-neutral-600">Termino la enseñanza media técnico-profesional en formación dual. Después quiero estudiar Ingeniería Informática.</p>
      </div>
    ),
  },
  {
    title: "Nov 2026",
    content: (
      <div className="max-w-xl">
        <p className="mb-2 text-lg font-semibold text-neutral-900">Hebra Norte y Scrapline Tycoon</p>
        <p className="text-neutral-600">Armo mi tienda online sobre Cloudflare Workers y un juego de Roblox, los dos coordinando agentes de IA con Agent Runner.</p>
      </div>
    ),
  },
  {
    title: "Jul 2026",
    content: (
      <div className="max-w-xl">
        <p className="mb-2 text-lg font-semibold text-neutral-900">PX100, visión artificial para un brazo robótico</p>
        <p className="text-neutral-600">Programo la detección con cámara de profundidad y el control del brazo para clasificar residuos. También hago la capacitación de la ACHS en seguridad y riesgos eléctricos.</p>
      </div>
    ),
  },
  {
    title: "Abr 2026",
    content: (
      <div className="max-w-xl">
        <p className="mb-2 text-lg font-semibold text-neutral-900">Desarrollador, Asociación La Reina</p>
        <p className="text-neutral-600">Mi primer trabajo pagado: desarrollo, despliego y mantengo la plataforma de socios que hoy sigue en producción.</p>
      </div>
    ),
  },
  {
    title: "Nov 2025",
    content: (
      <div className="max-w-xl">
        <p className="mb-2 text-lg font-semibold text-neutral-900">Robot con ESP32 controlado desde el navegador</p>
        <p className="text-neutral-600">Escribo el firmware en C++ con WebSocket y PWM. Antes había armado un robot de dos ruedas con Arduino y Bluetooth.</p>
      </div>
    ),
  },
];

const dot: Record<Project["tone"], string> = {
  on: "bg-emerald-500 ring-4 ring-emerald-500/20",
  wip: "bg-orange-500",
  off: "bg-slate-300",
};

function SectionTitle({ id, title, lede }: { id: string; title: string; lede?: string }) {
  return (
    <div className="mb-8">
      <h2 id={id} className="text-3xl font-semibold tracking-tight text-foreground">
        {title}
      </h2>
      {lede && <p className="mt-2 max-w-xl text-foreground/60">{lede}</p>}
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <QuordixWorkHero />

      <main>
        <div id="perfil" className="relative scroll-mt-24">
          <div className="pointer-events-none absolute inset-0 -z-0 overflow-hidden">
            <div className="absolute left-[8%] top-[20%] h-[28rem] w-[28rem] rounded-full bg-orange-200/50 blur-3xl" />
            <div className="absolute bottom-[10%] right-[6%] h-[24rem] w-[24rem] rounded-full bg-slate-200/70 blur-3xl" />
          </div>
          <GlassmorphismPortfolioBlock />
        </div>

        <section className="mx-auto max-w-4xl scroll-mt-24 px-6 py-20" aria-labelledby="t-trabajo" id="trabajo">
          <SectionTitle id="t-trabajo" title="Trabajo" lede="Los proyectos que mejor muestran cómo trabajo. Toca uno para ver el detalle." />
          <div className="border-t border-border">
            {projects.map((p, i) => (
              <details key={p.title} open={i === 0} className="group border-b border-border">
                <summary className="-mx-3 grid cursor-pointer list-none grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-1 rounded-xl px-3 py-5 hover:bg-orange-50/60 sm:grid-cols-[4rem_1fr_auto] [&::-webkit-details-marker]:hidden">
                  <span className="col-span-2 text-sm tabular-nums text-foreground/50 sm:col-span-1">{p.year}</span>
                  <span>
                    <b className="block text-lg font-semibold leading-snug text-foreground group-open:text-orange-600">{p.title}</b>
                    <span className="text-foreground/60">{p.summary}</span>
                  </span>
                  <span className="flex items-center gap-2 whitespace-nowrap text-sm text-foreground/60">
                    <span className={"h-2 w-2 rounded-full " + dot[p.tone]} />
                    {p.status}
                  </span>
                </summary>
                <div className="max-w-2xl pb-7 sm:pl-[5rem]">
                  <p className="mb-3 text-foreground/70">{p.body}</p>
                  <ul className="mb-4 list-disc space-y-1 pl-5 text-foreground/70 marker:text-orange-500">
                    {p.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                  <p className="text-sm text-foreground/60">
                    <b className="font-semibold text-foreground">Hecho con</b> {p.stack}{" "}
                    {p.link && (
                      <a className="text-orange-600 underline underline-offset-4 hover:text-orange-700" href={p.link.href} target="_blank" rel="noopener">
                        {p.link.label}
                      </a>
                    )}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-4xl scroll-mt-24 px-6 py-20" aria-labelledby="t-taller" id="taller">
          <SectionTitle id="t-taller" title="Taller" lede="Lo que hago con soldador, protoboard y PLC, en el liceo y en la casa." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {bench.map((b) => (
              <MagicCard
                key={b.t}
                className="rounded-2xl p-5"
                gradientColor="#fff7ed"
                gradientFrom="#f97316"
                gradientTo="#fdba74"
              >
                <h3 className="mb-1 font-semibold text-foreground">{b.t}</h3>
                <p className="text-foreground/60">{b.d}</p>
              </MagicCard>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-6 py-20" aria-labelledby="t-herr">
          <SectionTitle id="t-herr" title="Herramientas" lede="Las que he usado en proyectos reales, no en tutoriales." />
          <div className="relative -mx-6 flex flex-col gap-3 overflow-hidden">
            <Marquee pauseOnHover className="[--duration:40s]">
              {toolsSoftware.map((t) => (
                <span key={t} className="rounded-full border border-border bg-white px-4 py-2 text-sm text-foreground/80">{t}</span>
              ))}
            </Marquee>
            <Marquee reverse pauseOnHover className="[--duration:40s]">
              {toolsHardware.map((t) => (
                <span key={t} className="rounded-full border border-border bg-white px-4 py-2 text-sm text-foreground/80">{t}</span>
              ))}
            </Marquee>
            <div className="pointer-events-none absolute inset-y-0 left-0 w-1/6 bg-gradient-to-r from-background" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-1/6 bg-gradient-to-l from-background" />
          </div>
        </section>

        <section aria-label="Trayectoria" id="trayectoria" className="mx-auto max-w-5xl">
          <Timeline data={journey} heading="Trayectoria" intro="Lo que he hecho hasta ahora y lo que viene." />
        </section>

        <section className="mx-auto max-w-4xl scroll-mt-24 px-6 pb-24 pt-20" aria-labelledby="t-contacto" id="contacto">
          <SectionTitle id="t-contacto" title="Contacto" lede="¿Quieres conversar sobre un proyecto o ver alguno funcionando? Escríbeme." />
          <a
            className="break-words text-2xl font-semibold tracking-tight text-orange-600 underline decoration-2 underline-offset-8 hover:text-orange-700 sm:text-4xl"
            href="mailto:agustin.poblete.c09@gmail.com"
          >
            agustin.poblete.c09@gmail.com
          </a>
        </section>
      </main>

      <footer className="mx-auto flex max-w-4xl flex-wrap justify-between gap-4 border-t border-border px-6 pb-12 pt-6 text-sm text-foreground/50">
        <span>Agustín Poblete, Santiago de Chile</span>
        <a className="underline underline-offset-4 hover:text-foreground" href="https://github.com/agustinpobletec" target="_blank" rel="noopener">
          GitHub
        </a>
      </footer>
    </div>
  );
}
