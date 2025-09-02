// src/components/Education.jsx
import { useEffect, useMemo } from "react";
import useBreakpoint from "../hooks/useBreakpoint";

/* ====== Carreras ====== */
const CARRERAS = [
  {
    titulo: "Tecnico en Programación",
    institucion: "Universidad Nacional de Guillermo Brown",
    periodo: "Finalizado",
    detalle: "Algoritmos, Programacion Avanzada, POO, SQL, Estructuras, Redes, entre otros",
  },
  {
    titulo: "Tecnico en Ciencias de Datos",
    institucion: "Universidad Nacional de Guillermo Brown",
    periodo: "Cursando",
    detalle: "Analisis de datos, Bases de datos, BigData, Algoritmos, entre otros",
  },
];
/* ====== Tecnologías (UNA sola fila) ======
   Combiné tus dos listas; quité duplicados obvios y corregí alt.
*/
const TECH = [
  // (antes FRONTEND)
  { src: "/img/tech/html1.png",      alt: "HTML" },
  { src: "/img/tech/css1.png",       alt: "CSS" },
  { src: "/img/tech/excel.png",      alt: "Excel" },
  { src: "/img/tech/bootstrap1.png", alt: "Bootstrap" },
  { src: "/img/tech/tailwind1.png",  alt: "TailwindCSS" },
  { src: "/img/tech/js1.png",        alt: "JavaScript" },
  { src: "/img/tech/react1.png",     alt: "React" },
  { src: "/img/tech/python1.png",    alt: "Python" },
  { src: "/img/tech/django1.png",    alt: "Django" },
  { src: "/img/tech/mpl.png",    alt: "MPL" },
  { src: "/img/tech/pandas.png",    alt: "Pandas" },
  { src: "/img/tech/num.png",    alt: "Numpy" },
  { src: "/img/tech/java1.png",      alt: "Java" },
  { src: "/img/tech/c.png",          alt: "C#" },
  { src: "/img/tech/net.png",          alt: ".Net" },
  // (otros)
  { src: "/img/tech/mysql1.png",      alt: "MySQL" },
   { src: "/img/tech/sqlser.png",      alt: "Sqls" },
  { src: "/img/tech/git1.png",        alt: "Git" },
  { src: "/img/tech/github1.png",     alt: "GitHub" },
  { src: "/img/tech/docker1.png",     alt: "Docker" },
  { src: "/img/tech/azure.png",      alt: "Azure" },
  { src: "/img/tech/aws.png",      alt: "AWS" },
  { src: "/img/tech/kubernetes1.png", alt: "Kubernetes" },
  { src: "/img/tech/post.png",      alt: "Postman" },
  { src: "/img/tech/vsc.png",      alt: "VSC" },
  { src: "/img/tech/vs.png",      alt: "VS" },
  { src: "/img/tech/pb.png",      alt: "PB" },
  { src: "/img/tech/intell.png",      alt: "Intellj" },
  // si querés más, agregalos acá
];


/* ====== Carrusel una fila (responsive) ====== */
function TechRow({ logos }) {
  const bp = useBreakpoint();

  // Valores por breakpoint:
  // base: 3 visibles, box 56, gap 32, md: 4 visibles, lg+: 5 visibles
  const visible = bp === "lg" || bp === "xl" ? 5 : bp === "md" ? 4 : 3;
  const box     = bp === "lg" || bp === "xl" ? 72 : 56;
  const gap     = bp === "lg" || bp === "xl" ? 56 : 32;
  const duration= bp === "lg" || bp === "xl" ? 24 : 18;

  const track = useMemo(() => [...logos, ...logos], [logos]);

  const viewportWidth = useMemo(
    () => visible * box + (visible - 1) * gap,
    [visible, box, gap]
  );
  const trackWidth = useMemo(
    () => track.length * box + (track.length - 1) * gap,
    [track, box, gap]
  );

  return (
    <div className="relative marquee-clip mx-auto" style={{ width: `${viewportWidth}px` }}>
      <div
        className="marquee-track"
        style={{
          gap: `${gap}px`,
          width: `${trackWidth}px`,
          animation: `marquee-left ${duration}s linear infinite`,
        }}
      >
        {track.map((logo, i) => (
          <div key={`${logo.alt}-${i}`} className="logo-box" style={{ width: box, height: box }} title={logo.alt}>
            <img
              src={logo.src}
              alt={logo.alt}
              className="logo-img opacity-90 hover:opacity-100 transition-opacity drop-shadow-[0_2px_6px_rgba(0,0,0,.35)]"
              loading="lazy"
              decoding="async"
              draggable="false"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ====== Card simple ====== */
function Card({ title, subtitle, children, color }) {
  return (
    <div className={`rounded-2xl p-5 bg-gradient-to-br ${color} shadow-xl hover:scale-[1.01] transition`}>
      <h3 className="text-xl font-bold mb-1" style={{ fontFamily: "Orbitron, sans-serif" }}>{title}</h3>
      <p className="text-white/70 text-sm mb-2">{subtitle}</p>
      <div className="text-white/90 text-sm leading-relaxed">{children}</div>
    </div>
  );
}

export default function Education() {
  useEffect(() => {
    const items = document.querySelectorAll(".fade-up");
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add("in")),
      { threshold: 0.2 }
    );
    items.forEach(i => obs.observe(i));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="formacion" className="py-20 px-4 sm:px-6 lg:px-8 fade-up">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-bold text-center mb-10 text-accent" style={{ fontFamily: "Orbitron, sans-serif" }}>
          Formación Académica y Tecnologías
        </h2>

        {/* Carreras con colores propios */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <Card
            title={CARRERAS[0].titulo}
            subtitle={`${CARRERAS[0].institucion} · ${CARRERAS[0].periodo}`}
            color="from-emerald-600/40 to-emerald-800/20 border border-emerald-500/30"
          >
            {CARRERAS[0].detalle}
          </Card>
          <Card
            title={CARRERAS[1].titulo}
            subtitle={`${CARRERAS[1].institucion} · ${CARRERAS[1].periodo}`}
            color="from-purple-600/40 to-purple-800/20 border border-purple-500/30"
          >
            {CARRERAS[1].detalle}
          </Card>
        </div>

        {/* Tecnologías — una sola fila, responsive */}
        <h3 className="text-base sm:text-lg font-semibold text-white/80 text-center mb-3 sm:mb-4">
          Tecnologías
        </h3>
        <TechRow logos={TECH} />
      </div>
    </section>
  );
}