"use client";
import { useEffect } from "react";

export default function RevealInit() {
  useEffect(() => {
    // 1) Accesibilidad: si el usuario prefiere menos animación, mostramos todo sin efectos
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));

    if (reduceMotion) {
      els.forEach(el => el.classList.add("visible"));
      return;
    }

    // 2) IntersectionObserver con margen para arrancar antes
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;

          // Stagger opcional por elemento
          const delayAttr = el.getAttribute("data-delay");
          const delay = delayAttr ? parseInt(delayAttr, 10) : 0;

          // Evita re-animaciones
          io.unobserve(el);
          if (delay > 0) {
            setTimeout(() => el.classList.add("visible"), delay);
          } else {
            el.classList.add("visible");
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -10% 0px", // dispara un poco antes del viewport inferior
      }
    );

    els.forEach((el) => io.observe(el));

    // 3) (Opcional) observar DOM dinámico: si insertas nuevas .reveal después
    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        m.addedNodes.forEach((n) => {
          if (n instanceof HTMLElement && n.matches?.(".reveal")) io.observe(n);
          if (n instanceof HTMLElement) {
            n.querySelectorAll?.(".reveal").forEach((child) => io.observe(child as Element));
          }
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
