function Project({ img, title, children, link }) {
  return (
    <div className="rounded-2xl overflow-hidden bg-white/5 backdrop-blur border border-white/10 shadow-xl hover:-translate-y-1 transition">
      {img && <img src={img} alt={title} className="w-full h-56 object-contain bg-gradient-to-br from-cyan-900/40 to-transparent" />}
      <div className="p-5 text-center">
        <h3 className="text-xl font-semibold mb-2" style={{ fontFamily: 'Orbitron, sans-serif' }}>{title}</h3>
        <p className="text-white/80 text-sm mb-4">{children}</p>
        {link && <a href={link} target="_blank" className="inline-block px-4 py-2 rounded-lg bg-sky-500/90 hover:bg-sky-400 text-black font-semibold">Ver proyecto</a>}
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="proyectos" className="py-20 px-6 fade-up">
      <div className="mx-auto max-w-6xl">
        <h2
          className="text-3xl font-bold text-center mb-10 text-sky-600"
          style={{ fontFamily: "Orbitron, sans-serif" }}
        >
          Proyectos
        </h2>


        <h3 className="text-lg font-semibold mb-3 text-white/80">Desarrollador </h3>
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          <Project img="/img/tech/magozoficial.png" title="Sitio Web MagoZ IT Solutions" link="https://magozitsolutions.com/">
            Co-Fundador y Desarrollador Web de MagoZ IT Solutions, sitio Web oficial de la empresa. Creado con React + Bootstrap + Vite.
          </Project>
          <Project img="/img/tech/gomesama.png" title="Gomesama e-commerce" link="https://gomesama.com">
            React + Django + PostgreSQL. Carrito, stock en tiempo real y pedidos por WhatsApp.
          </Project>
          <Project img="/img/tech/gopedidos.png" title="GO Pedidos" link="https://magozitsolutions.com/gopedidos">
            Una de las funcines mas populares que creamos, un sistema de pedidos para negocios que manejan entregas a domicilio.
          </Project><Project img="/img/tech/helado.png" title="Heladeria" link="https://helado-app.vercel.app/">
            Creada para heladerias que maneja entregas a domicilio.(Creada con la idea de que se utilice via celular)
          </Project>
          <Project img="/img/tech/categorias.png" title="Categorias de Productos" link="https://github.com/MarianoGabrielV/categoriasdeproductos">
            Aplicacion de escritorio para polirrubros que contiene un CRUD en el cual se pueden realizar todo tipo de tareas dentro de una tientra.
          </Project>
          <Project img="/img/tech/pizza.png" title="Pizzerias" link="https://pizzeria-donpepe.vercel.app/">
            Creada para pizzerias que maneja entregas a domicilio.(Creada con la idea de que se utilice via celular)
          </Project>
          <Project img="/img/tech/clima.png" title="Clima" link="https://dondeelclima.netlify.app/">
            Segun la localicacion mundialemente puesta, la app lanza el pronostico extendido.
          </Project>
          <Project img="/img/tech/hambur.png" title="Hamburgeserias" link="https://burga-app.vercel.app/">
            Creada para hamburgeserias que maneja entregas a domicilio.(Creada con la idea de que se utilice via celular)
          </Project>
          <Project img="/img/tech/descansoysalud.png" title="Descanso y Salud" link="https://github.com/MarianoGabrielV/descansoysalud">
            Realizada con Python-Tkinter. App de escritorio dedicada a la salud frente a la PC, la cual mediante alertas recomienda descansos para los usuarios.
          </Project>
          <Project img="/img/tech/conver.png" title="Conversor" link="https://github.com/MarianoGabrielV/conversorpdf">
            Realizada con Python-Tkinter. App de escritorio dedicada convertir archivos Word o Excel en PDF's.
          </Project>
        </div>
      </div>
    </section>
  )
}
