// src/components/Contact.jsx
export default function Contact() {
  return (
    <section id="contacto" className="py-20 px-4 sm:px-6 lg:px-8 fade-up">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-bold mb-6 text-accent" style={{fontFamily:'Orbitron, sans-serif'}}>
          Contacto
        </h2>
        <p className="text-white/80 mb-6">
          ¿Hablamos? Escribime por LinkedIn, WhatsApp o podés observar mis proyectos en GitHub
        </p>
        <div className="flex gap-3 justify-center">
          <a
            className="px-4 py-2 rounded-lg bg-white/10 border border-white/10 transition-colors hover-accent"
            href="https://www.linkedin.com/in/marianovergniaud/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a
            className="px-4 py-2 rounded-lg bg-white/10 border border-white/10 transition-colors hover-accent"
            href="https://wa.me/5491162123307"
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
          <a
            className="px-4 py-2 rounded-lg bg-white/10 border border-white/10 transition-colors hover-accent"
            href="https://github.com/MarianoGabrielV"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
