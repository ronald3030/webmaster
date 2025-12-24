'use client';

import Image from 'next/image';

const clientLogos = [
  { src: '/images/clientes/imagen1.png', alt: 'Logo cliente agencia digital Tiffany León Santo Domingo' },
  // imagen2.png e imagen5.png serán reemplazadas por nuevas imágenes
  { src: '/images/clientes/imagen2.png?v=2', alt: 'Empresa cliente marketing digital República Dominicana' },
  { src: '/images/clientes/imagen3.png', alt: 'Marca gestionada por Tiffany León agencia publicidad' },
  { src: '/images/clientes/imagen4.png', alt: 'Cliente satisfecho servicios branding Santo Domingo' },
  { src: '/images/clientes/imagen5.png?v=2', alt: 'Logo empresa cliente redes sociales Tiffany León' },
  { src: '/images/clientes/imagen6.png', alt: 'Cliente agencia marketing digital República Dominicana' },
  { src: '/images/clientes/imagen7.png', alt: 'Marca con gestión community manager Santo Domingo' },
  { src: '/images/clientes/imagen8.png', alt: 'Empresa cliente diseño gráfico Tiffany León' },
  { src: '/images/clientes/imagen9.png', alt: 'Cliente producción audiovisual agencia digital RD' },
];

export default function ClientsSection() {
  return (
    <section id="clientes" aria-labelledby="clientes-title" className="scroll-mt-24 py-24 bg-primary-gray">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 reveal">
          <h2 id="clientes-title" className="text-4xl md:text-5xl font-bold mb-4">
            Marcas que han confiado <span className="bg-gradient-to-r from-[#c501e2] to-[#e6007e] bg-clip-text text-transparent">en nosotros</span>
          </h2>
          <p className="text-lg max-w-3xl mx-auto text-neutral-dark">
            Construimos relaciones de éxito a largo plazo.
          </p>
        </div>

        <div className="relative overflow-hidden reveal" aria-live="polite">
          <div className="flex space-x-20 animate-marquee hover:[animation-play-state:paused] will-change-transform">
            {clientLogos.concat(clientLogos).map((logo, i) => (
              <div
                key={`${logo.alt}-${i}`}
                className="flex-shrink-0 bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
                aria-label={logo.alt}
              >
                <div className="w-32 h-20 relative flex items-center justify-center">
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    width={128}
                    height={80}
                    className="object-contain w-full h-full grayscale hover:grayscale-0 transition-all duration-300"
                    priority={i < 9}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
