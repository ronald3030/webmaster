'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

const items = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#metodologia', label: 'Metodología' },
  { href: '#sobre-mi', label: 'Sobre Mí' },
  { href: '#clientes', label: 'Clientes' },
  { href: '#contacto', label: 'Contacto' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  // Scroll header style
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Body scroll lock + escape key + click outside
  useEffect(() => {
    const original = document.body.style.overflow;
    document.body.style.overflow = open ? 'hidden' : original;

    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const onClickOutside = (e: MouseEvent) => {
      if (!open) return;
      const target = e.target as Node;
      if (menuRef.current && !menuRef.current.contains(target) && btnRef.current && !btnRef.current.contains(target)) {
        setOpen(false);
      }
    };

    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClickOutside);

    return () => {
      document.body.style.overflow = original;
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClickOutside);
    };
  }, [open]);

  // (Opcional) sección activa en el menú
  useEffect(() => {
    const sections = items
      .map(i => document.querySelector<HTMLElement>(i.href))
      .filter(Boolean) as HTMLElement[];

    if (sections.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setActive('#' + visible.target.id);
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    sections.forEach(s => io.observe(s));
    return () => io.disconnect();
  }, []);

  const light = scrolled ? 'text-gray-700' : 'text-white';

  return (
    <header
      id="header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-4 ${
        scrolled ? 'bg-white/90 backdrop-blur-lg shadow-md' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link href="#inicio" className="flex items-center" prefetch={false} aria-label="Ir al inicio">
            <Image
              src="/images/tifa/logo1.png?v=1"
              alt="Tiffany León Digital Agency"
              width={1000}
              height={280}
              priority
              className={`h-24 md:h-32 w-auto transition ${scrolled ? 'invert' : ''}`}
              style={{ transform: 'scale(1.5)', transformOrigin: 'left center' }}
            />
          </Link>

          <nav className="hidden md:flex items-center space-x-8" aria-label="Principal">
            {items.map(i => (
              <Link
                key={i.href}
                href={i.href}
                prefetch={false}
                className={`header-link font-medium transition-colors duration-300 ${
                  active === i.href ? 'text-primary-pink' : `${light} hover:text-primary-pink`
                }`}
              >
                {i.label}
              </Link>
            ))}
          </nav>

          <Link
            href="#contacto"
            prefetch={false}
            className="hidden md:inline-block bg-primary-pink text-white px-6 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 shadow-lg hover:shadow-xl hover:bg-primary-blue hover:scale-105 transform"
          >
            Hablemos de tu Marca
          </Link>

          <button
            ref={btnRef}
            id="mobile-menu-button"
            className={`md:hidden text-2xl z-50 ${light}`}
            aria-controls="mobile-menu"
            aria-expanded={open}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setOpen(v => !v)}
          >
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Menú móvil */}
      <div
        id="mobile-menu"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        className={`fixed top-0 left-0 w-full h-full bg-white/95 backdrop-blur-lg z-40 md:hidden transition-transform duration-300 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="h-full flex flex-col items-center justify-center space-y-8 text-2xl">
          {items.map(i => (
            <Link
              key={i.href}
              href={i.href}
              prefetch={false}
              className={`mobile-link ${active === i.href ? 'text-primary-pink' : 'text-gray-700'}`}
              onClick={() => setOpen(false)}
            >
              {i.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
