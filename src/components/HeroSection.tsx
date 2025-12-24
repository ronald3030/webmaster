'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useRef } from 'react';

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Solo revela elementos dentro del hero (evita revelar todo el sitio)
    const scope = heroRef.current;
    if (!scope) return;
    scope.querySelectorAll<HTMLElement>('.reveal').forEach(el => el.classList.add('visible'));
  }, []);

  return (
    <section
      ref={heroRef}
      id="inicio"
      className="scroll-mt-24 min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-primary-black to-primary-blue text-white"
      aria-label="Sección de inicio"
    >
      <div className="container mx-auto px-4 text-center z-10">
        <div className="reveal">
          {/* Logo móvil eliminado a solicitud */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Creamos historias que conectan y generan
            <span className="bg-gradient-to-r from-primary-pink to-primary-yellow bg-clip-text text-transparent"> impacto :D_</span>
          </h1>

          <p className="text-lg md:text-xl text-white/80 mb-12 max-w-3xl mx-auto">
            Transformamos tu visión en resultados medibles. Es hora de que tu marca brille.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="#contacto"
              prefetch={false}
              className="inline-block bg-primary-turquoise text-primary-black px-10 py-4 rounded-full font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:bg-primary-yellow hover:scale-105 focus:outline-none focus:ring-4 focus:ring-white/30"
            >
              Eleva tu Marca
            </Link>

            <Link
              href="#metodologia"
              prefetch={false}
              className="inline-block bg-transparent border-2 border-primary-pink text-white px-10 py-4 rounded-full font-semibold text-lg hover:bg-primary-pink transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-white/30"
            >
              Nuestra Estrategia
            </Link>
          </div>
        </div>
      </div>

      {/* Logo como fondo (posicionado donde indicaste) + blobs decorativos */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
        {/* Logo de fondo desactivado */}
        <div className="absolute top-20 right-6 md:right-20 w-72 md:w-96 h-72 md:h-96 bg-primary-turquoise rounded-full opacity-10 md:filter md:blur-3xl motion-safe:animate-blob" />
        <div className="absolute bottom-16 left-6 md:left-20 w-56 md:w-72 h-56 md:h-72 bg-primary-pink rounded-full opacity-10 md:filter md:blur-3xl motion-safe:animate-blob md:[animation-delay:2s]" />
      </div>
    </section>
  );
}
