// src/components/Hero.jsx
// src/components/Hero.jsx
import { useEffect } from 'react'

export default function Hero() {
  useEffect(() => {
    const items = document.querySelectorAll('.fade-up')
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => e.isIntersecting && e.target.classList.add('in'))
    }, { threshold: 0.2 })
    items.forEach(i => obs.observe(i))
    return () => obs.disconnect()
  }, [])

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center text-center px-6 overflow-hidden"
    >
      {/* Video de fondo (SIN blur, con zoom suave) */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover [animation:slow-zoom_18s_linear_infinite_alternate]"
      >
        {/* Ajustá la ruta/archivo si cambias el nombre */}
        <source src="/Videos/video3.mp4" type="video/mp4" />
        {/* Opcional (mejor calidad/bitrate a igual peso):
           <source src="/Videos/video3.webm" type="video/webm" /> */}
      </video>

      {/* Overlay más sutil para mejorar legibilidad del texto */}
      <div className="absolute inset-0 bg-black/30"></div>

      {/* Contenido */}
      <div className="relative z-10 rounded-2xl p-8 fade-up">
        <h1
          className="text-4xl md:text-5xl font-bold mb-3 drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]"
          style={{ fontFamily: 'Orbitron, sans-serif' }}
        >
          Hola, soy Mariano Vergniaud
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto leading-relaxed drop-shadow-[0_1px_6px_rgba(0,0,0,0.6)]">
          <strong className="text-sky-400">Full Stack Developer </strong> & <strong className="text-sky-400">Analista de Datos </strong>
          
        </p>
      </div>
    </section>
  )
}
