"use client";

import { useEffect, useState } from "react";

/** Tombol tema: gelap <-> terang, pilihan disimpan di browser pengunjung. */
export function ThemeToggle() {
  const [light, setLight] = useState(false);

  useEffect(() => {
    setLight(document.documentElement.dataset.theme === "light");
  }, []);

  function toggle() {
    const next = light ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
    setLight(!light);
  }

  return (
    <button className="theme-btn" type="button" aria-pressed={light} onClick={toggle}>
      {light ? "Tema gelap" : "Tema terang"}
    </button>
  );
}
