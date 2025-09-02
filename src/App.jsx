// src/App.jsx
import { useEffect, useState } from "react";
import Loader from "./components/Loader.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Education from "./components/Education.jsx";
import Projects from "./components/Projects.jsx";
import Experience from "./components/Experience.jsx";
import Contact from "./components/Contact.jsx";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [hideLoader, setHideLoader] = useState(false);

  useEffect(() => {
    const soloPrimeraVisita = false; // true si querés mostrarlo solo la primera vez
    const alreadySeen = localStorage.getItem("seenSplash") === "1";

    const MIN_DISPLAY_MS = 3000; // mínimo 7s
    const MAX_WAIT_MS = 1000;    // espera máxima por assets
    const start = performance.now();

    async function preload() {
      if (soloPrimeraVisita && alreadySeen) {
        setLoading(false);
        return;
      }

      // Assets a precargar
      const assets = [
        "/Videos/video.mp4",  // tu video de fondo
        "/img/fondo.png",     // opcional
      ];

      const preloadImage = (src) =>
        new Promise((res) => {
          const img = new Image();
          img.onload = res;
          img.onerror = res;
          img.src = src;
        });

      const preloadVideo = (src) =>
        new Promise((res) => {
          const v = document.createElement("video");
          v.src = src;
          v.preload = "metadata";
          v.onloadedmetadata = res;
          v.onerror = res;
        });

      const tasks = assets.map((a) =>
        a.endsWith(".mp4") || a.endsWith(".webm") ? preloadVideo(a) : preloadImage(a)
      );

      const maxWait = new Promise((res) => setTimeout(res, MAX_WAIT_MS));

      await Promise.race([Promise.all(tasks), maxWait]);

      // asegurar mínimo 7s
      const elapsed = performance.now() - start;
      const remaining = Math.max(0, MIN_DISPLAY_MS - elapsed);

      setTimeout(() => {
        setHideLoader(true);
        setTimeout(() => {
          setLoading(false);
          if (soloPrimeraVisita) localStorage.setItem("seenSplash", "1");
        }, 500);
      }, remaining);
    }

    preload();
  }, []);

  return (
    <>
      <div className={hideLoader ? "animate-fade-out" : ""}>
        <Loader show={loading} brand="MaGoz IT Solutions" />
      </div>

      <div className={loading ? "opacity-0 pointer-events-none select-none" : "opacity-100 transition-opacity"}>
        <Navbar />
        <main className="pt-16">
          <Hero />
          <Education />
          <Projects />
          <Experience />
          <Contact />
        </main>
      </div>
    </>
  );
}
