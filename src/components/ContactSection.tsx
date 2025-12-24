'use client';

import { useState } from 'react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Formatear mensaje para WhatsApp
    const whatsappMessage = `¡Hola Tiffany! 🌟%0A%0A*Nombre:* ${formData.name}%0A*Email:* ${formData.email}%0A%0A*Mensaje:*%0A${formData.message}`;
    
    // Abrir WhatsApp con el mensaje pre-llenado
    window.open(`https://wa.me/18496202629?text=${whatsappMessage}`, '_blank');
    
    // Limpiar formulario
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contacto" aria-labelledby="contacto-title" className="scroll-mt-24 py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-primary-pink to-primary-turquoise p-8 sm:p-12 rounded-3xl shadow-2xl reveal">
          <div className="text-center mb-12">
            <h2 id="contacto-title" className="text-4xl md:text-5xl font-bold mb-4 text-white">
              ¿Lista para <span className="bg-gradient-to-r from-white to-primary-yellow bg-clip-text text-transparent">dominar</span> tu mercado?
            </h2>
            <p className="text-lg text-white/90 max-w-3xl mx-auto">
              Hablemos de cómo llevar tu marca al siguiente nivel.
            </p>
          </div>

          <form
            className="space-y-4 max-w-lg mx-auto"
            onSubmit={handleSubmit}
            aria-describedby="privacidad"
          >
            <label className="block">
              <span className="sr-only">Nombre</span>
              <input
                type="text"
                name="name"
                placeholder="Tu nombre"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border-none bg-white/80 focus:ring-2 focus:ring-white transition"
                autoComplete="name"
              />
            </label>

            <label className="block">
              <span className="sr-only">Email</span>
              <input
                type="email"
                name="email"
                placeholder="Tu email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border-none bg-white/80 focus:ring-2 focus:ring-white transition"
                autoComplete="email"
                inputMode="email"
              />
            </label>

            <label className="block">
              <span className="sr-only">Mensaje</span>
              <textarea
                name="message"
                rows={5}
                placeholder="Cuéntame tu visión..."
                required
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border-none bg-white/80 focus:ring-2 focus:ring-white transition resize-none"
              />
            </label>

            <button
              type="submit"
              className="w-full bg-primary-black text-white px-8 py-3 rounded-lg font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:bg-primary-blue hover:scale-105"
            >
              Enviar Visión de Proyecto
            </button>

            <p id="privacidad" className="text-white/80 text-sm text-center">
              No compartimos tu información con terceros.
            </p>
          </form>

          <div className="mt-12 text-center">
            <p className="text-white/90 mb-2">También puedes contactarme directamente:</p>
            <p className="text-lg font-semibold text-white">digitalagencybytl@gmail.com</p>
            <p className="text-lg font-semibold text-white">+1 (849) 620-2629</p>
          </div>
        </div>
      </div>
    </section>
  );
}
