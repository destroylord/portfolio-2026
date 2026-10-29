"use client";

import { useEffect } from "react";

/**
 * Gerak halaman dan penanda menu aktif. Berjalan setelah hydration.
 * - Perintah di baris prompt [data-typing] diketik sekali, lalu isi (.reveal) muncul bertahap saat di-scroll.
 * - Tautan di [data-spy] menandai bagian yang sedang dibaca.
 * Tanpa JavaScript atau dengan prefers-reduced-motion, semua isi langsung tampil.
 */
export function Motion() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hasIO = "IntersectionObserver" in window;
    const items = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    const observers: IntersectionObserver[] = [];
    const timers: number[] = [];

    // Jeda bertahap 80ms antar-elemen di dalam bagian yang sama.
    const groups = new Map<Element, number>();
    items.forEach((el) => {
      const group = el.closest("section, header, footer") ?? document.body;
      const i = groups.get(group) ?? 0;
      el.style.setProperty("--d", `${Math.min(i, 6) * 80}ms`);
      groups.set(group, i + 1);
    });

    const startReveal = () => {
      if (reduce || !hasIO) return items.forEach((el) => el.classList.add("in"));
      const io = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("in");
              io.unobserve(e.target);
            }
          }),
        { rootMargin: "0px 0px -8% 0px" },
      );
      items.forEach((el) => io.observe(el));
      observers.push(io);
    };

    // Gerak khas: perintah di baris prompt pertama diketik sekali.
    const prompt = document.querySelector<HTMLElement>("[data-typing]");
    const typed = prompt?.querySelector<HTMLElement>(".typed");
    if (!prompt || !typed || reduce) {
      startReveal();
    } else {
      const text = typed.dataset.text ?? typed.textContent ?? "";
      typed.textContent = "";
      prompt.classList.add("typing");
      let n = 0;
      const step = () => {
        typed.textContent = text.slice(0, ++n);
        if (n < text.length) timers.push(window.setTimeout(step, 60));
        else
          timers.push(
            window.setTimeout(() => {
              prompt.classList.remove("typing");
              startReveal();
            }, 200),
          );
      };
      step();
    }

    // Penanda menu aktif (hanya untuk tautan ke bagian di halaman ini).
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-spy] a[href^="#"]'));
    if (links.length && hasIO) {
      const setCurrent = (id: string) =>
        links.forEach((a) =>
          a.getAttribute("href") === `#${id}` ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"),
        );
      const spy = new IntersectionObserver(
        (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)),
        { rootMargin: "-45% 0px -50% 0px" },
      );
      new Set(links.map((a) => a.getAttribute("href")!.slice(1))).forEach((id) => {
        const el = document.getElementById(id);
        if (el) spy.observe(el);
      });
      observers.push(spy);
    }

    return () => {
      timers.forEach(clearTimeout);
      observers.forEach((o) => o.disconnect());
    };
  }, []);

  return null;
}
