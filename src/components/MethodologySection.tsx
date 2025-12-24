'use client';

const steps = [
  { n: 1, title: 'Diagnóstico y Visión', desc: 'Entendemos tu ADN y definimos objetivos claros.' , grad: 'from-primary-pink to-primary-yellow' },
  { n: 2, title: 'Estrategia a Medida',  desc: 'Plan único enfocado en tu público y metas.'     , grad: 'from-primary-turquoise to-primary-blue' },
  { n: 3, title: 'Ejecución Impecable',   desc: 'Implementación con creatividad y precisión.'    , grad: 'from-primary-blue to-primary-black' },
  { n: 4, title: 'Optimización y Crecimiento', desc: 'Medimos, aprendemos y escalamos.'          , grad: 'from-primary-turquoise to-primary-pink' },
];

export default function MethodologySection() {
  return (
    <section id="metodologia" aria-labelledby="metodologia-title" className="scroll-mt-24 py-24 bg-primary-gray">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 reveal">
          <h2 id="metodologia-title" className="text-4xl md:text-5xl font-bold mb-4">
            Nuestra Metodología <span className="bg-gradient-to-r from-[#c501e2] to-[#e6007e] bg-clip-text text-transparent">Estratégica</span>
          </h2>
          <p className="text-lg max-w-3xl mx-auto text-neutral-dark">
            Un proceso claro y efectivo para resultados excepcionales.
          </p>
        </div>

        <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((s, i) => (
            <li key={s.n} className="reveal" style={{ transitionDelay: `${i * 120}ms` }}>
              <article className="bg-white p-8 rounded-2xl text-center shadow-lg h-full">
                <div className={`mx-auto w-20 h-20 rounded-full bg-gradient-to-br ${s.grad} flex items-center justify-center text-white text-3xl font-bold mb-4`}>
                  {s.n}
                </div>
                <h3 className="text-xl font-bold mb-2">{s.title}</h3>
                <p className="text-gray-600">{s.desc}</p>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

