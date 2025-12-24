'use client';

const services: string[] = [
  'VARIEDAD DE SERVICIOS',
  'MANEJO DE REDES SOCIALES',
  'GOOGLE ADS',
  'GOOGLE MAPS',
  'BRANDING / DISEÑO RRSS',
  'PRODUCCIONES FOTOGRAFÍA / VIDEO (COBERTURAS EVENTOS)',
  'ELABORACIÓN DE PÁGINAS WEB',
  'COLOCACIÓN DE ANUNCIOS + REPORTES',
  'ESTRATEGIAS PARA RRSS',
];

export default function ServicesSection() {
  return (
    <section id="servicios" aria-labelledby="servicios-title" className="scroll-mt-24 py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 reveal">
          <h2 id="servicios-title" className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Variedad</span> de Servicios
          </h2>
          <p className="text-lg text-gray-500 max-w-3xl mx-auto">
            Soluciones estratégicas y creativas para impulsar tu marca.
          </p>
        </div>

        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <li key={s} className="reveal" style={{ transitionDelay: `${i * 100}ms` }}>
              <article className="relative service-card bg-white border border-gray-200 rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300">
                <h3 className="text-xl font-semibold mb-3 text-neutral-dark">{s}</h3>
                <div className="flex items-center justify-between">
                  <p className="text-gray-600">Plan a tu medida.</p>
                  <a
                    href={`https://wa.me/18496202629?text=${encodeURIComponent('Hola Tiffany, me interesa el servicio: ')}${encodeURIComponent(s)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-secondary transition-colors"
                    aria-label={`Contactar por WhatsApp sobre ${s}`}
                  >
                    WhatsApp
                  </a>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}



