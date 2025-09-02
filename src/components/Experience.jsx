export default function Experience() {
  return (
    <section id="experiencia" className="py-20 px-6 fade-up">
      <div className="mx-auto max-w-4xl">
        <h2
          className="text-3xl font-bold text-center mb-10 text-sky-600"
          style={{ fontFamily: "Orbitron, sans-serif" }}
        >
          Experiencia Laboral
        </h2>

        <article className="rounded-2xl p-6 bg-gradient-to-br from-indigo-900/50 to-black/30 border border-white/10 shadow-xl">
          <h3 className="text-xl font-semibold mb-1">Soporte de Integraciones - Aplicación BEES</h3>
          <p className="text-white/80 mb-3">Workgroup · Cliente Cervecería Quilmes · Feb. 2024 – Actualidad · Remoto</p>
          <ul className="list-disc list-inside text-white/90 space-y-1">
            <li>Monitoreo y soporte de integraciones.</li>
            <li>Automatizaciones y análisis de logs.</li>
            <li>Supervisión de microservicios para integrar datos entre BEES y bases del cliente.</li>
            <li>Validación de sincronización bidireccional de datos.</li>
            <li>Resolución de tickets e incidentes vía plataforma de gestión.</li>
            <li>Consultas SQL y revisión de archivos JSON (uso de DBeaver, PuTTY).</li>
            <li>Corrección de errores y propuesta de mejoras en los procesos de integración.</li>
            <li>Documentación de incidencias y soluciones en intranet corporativa.</li>
            <li>Uso de herramientas: DBeaver, PuTTY, Tiketera, AS400.</li>
            <li>Migracion de entornos de los paises Argentina, Paraguay, Uruguay y Bolivia</li> 
          </ul>
          <br />
          <h3 className="text-xl font-semibold mb-1">Desarrollo</h3>
          <p className="text-white/80 mb-3">Workgroup · Cliente quien solicite el servicio de desarrollo web</p>
          <ul className="list-disc list-inside text-white/90 space-y-1">
            <li>Desarrollo de proyecto de integración con Google Analytics.</li>
            <li>Desarrollo de proyecto con Python, bot de respuestas para Linkedin, entrenamiento de una IA</li>
            <li>Desarrollo de sitio web para un cliente especifico, utilizando WordPress y PHP</li>
            <li>Desarrollo de sitios web con tecnologias como JS - REACT entre otras.</li>
          </ul>
        </article>
        <br />
        <article className="rounded-2xl p-6 bg-gradient-to-br from-indigo-900/50 to-black/30 border border-white/10 shadow-xl">
          <h3 className="text-xl font-semibold mb-1">DOCENTE ENCARGADO DEL AREA DE TECNOLOGIAS</h3>
          <p className="text-white/80 mb-3">Docente de escuelas Secundarias – Actualidad ·</p>
          <ul className="list-disc list-inside text-white/90 space-y-1">
            <li>Docente de Informatica.</li>
            <li>Docente encargado de Laboratorio de Hardware.</li>
            <li>Docente encargado de Laboratorio de Software.</li>
            <li>Docente de Nuevas Tecnologías de la Información y la Conectividad.</li>
            <li>Clases particulareas de Python.</li>
          </ul>
          
        </article>
        <br />
        <article className="rounded-2xl p-6 bg-gradient-to-br from-indigo-900/50 to-black/30 border border-white/10 shadow-xl">
          <h3 className="text-xl font-semibold mb-1">Co-Fundador de la empresa MaGoz Soluciones IT</h3>
          <p className="text-white/80 mb-3">Empresa dedicada a la creacion de sitios web y desarrollo – Actualidad ·</p>
          <ul className="list-disc list-inside text-white/90 space-y-1">
            <li>Creaciones de sitios web personificados.</li>
            <li>Desarrollo de aplicaciones de escritorio a medida del cliente.</li>
          </ul>
          
        </article>
      </div>
    </section>
  )
}
