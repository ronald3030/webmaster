'use client';

import Image from 'next/image';

export default function AboutSection() {
  return (
    <section id="sobre-mi" aria-labelledby="sobre-mi-title" className="scroll-mt-24 py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Reordenado para que la imagen quede a la derecha en escritorios */}
        <div className="grid lg:grid-cols-5 gap-16 items-center">
          {/* Texto primero en móvil, mantiene orden; imagen se coloca a la derecha en lg con order utilities */}
          <div className="lg:col-span-3 reveal order-2 lg:order-1" data-delay="120">
            <h2 id="sobre-mi-title" className="text-4xl md:text-5xl font-bold mb-6">
              HOLA, SOY <span className="gradient-text">TIFFANY LEÓN</span>
            </h2>
            <p className="text-lg text-gray-600 mb-4">
              Me apasiona escribir la historia de las marcas y ayudarlas a alcanzar su máximo potencial. Soy licenciada
              en Comunicación Publicitaria, egresada de la Universidad Iberoamericana (UNIBE), y tengo una maestría en
              Marketing Digital y Comunicación de la Universidad Española CEREM Global Business School. Con más de 8 años
              de experiencia, he trabajado como Community Manager y Digital Marketer, hasta convertirme en SEO de mi propia
              agencia, un proyecto que crece e impulsa marcas cada día.
            </p>
            <p className="text-lg text-gray-600">
              Nuestro propósito es ofrecer contenido de valor y constante, con un enfoque claro: ayudar a nuestros clientes a
              alcanzar sus objetivos. No se trata solo de publicar, sino de contar una historia detrás de cada contenido. No somos
              solo una agencia. Somos creatividad. Somos innovación. Porque menos es más… cuando se piensa con estrategia.
            </p>

            <dl className="mt-8 grid grid-cols-3 gap-6 reveal" data-delay="200" aria-label="Métricas de experiencia">
              <div>
                <dt className="sr-only">Años de experiencia</dt>
                <dd className="text-3xl font-bold text-primary-turquoise">+8</dd>
                <span className="text-gray-600">Años</span>
              </div>
              <div>
                <dt className="sr-only">Clientes</dt>
                <dd className="text-3xl font-bold text-primary-turquoise">+20</dd>
                <span className="text-gray-600">Clientes</span>
              </div>
              <div>
                <dt className="sr-only">Proyectos</dt>
                <dd className="text-3xl font-bold text-primary-turquoise">+50</dd>
                <span className="text-gray-600">Proyectos</span>
              </div>
            </dl>
          </div>

          {/* Contenedor de imagen: a la derecha en pantallas grandes */}
          <div className="lg:col-span-2 reveal order-1 lg:order-2" data-delay="0">
            <div className="relative max-w-sm mx-auto">
              <div className="relative rounded-full overflow-hidden shadow-2xl aspect-square">
                <Image
                  src="/images/tifa/tifa.png?v=2"
                  alt="Retrato de Tiffany León"
                  fill
                  sizes="(max-width: 1024px) 320px, 480px"
                  className="object-cover object-[center_30%] md:object-[center_35%]"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
