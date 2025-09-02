// src/components/Loader.jsx
export default function Loader({ show = true, brand = " Cofundador de MaGoz IT Solutions" }) {
  if (!show) return null;
  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black text-white"
      role="status"
      aria-live="polite"
    >
      <div className="flex flex-col items-center gap-4">
        <h1 className="text-2xl font-bold tracking-wide text-lime-400">Co fundador de {brand}</h1>
        <p className="text-white/80">Cargando Porfolio</p>

        {/* Puntitos animados */}
        <div className="flex gap-2 mt-2">
          <span className="w-2 h-2 rounded-full bg-white animate-bounce" style={{ animationDelay: "0ms" }} />
          <span className="w-2 h-2 rounded-full bg-white animate-bounce" style={{ animationDelay: "150ms" }} />
          <span className="w-2 h-2 rounded-full bg-white animate-bounce" style={{ animationDelay: "300ms" }} />
        </div>
      </div>
    </div>
  );
}
