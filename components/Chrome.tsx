import { content as c } from "@/content";
import { Text } from "@/components/Text";
import { ThemeToggle } from "@/components/ThemeToggle";

const sections = [
  { id: "tentang", label: "tentang" },
  { id: "stack", label: "stack" },
  { id: "proyek", label: "proyek" },
  { id: "pengalaman", label: "pengalaman" },
  { id: "kontak", label: "kontak" },
];

export function DraftNote() {
  if (!c.draft) return null;
  return (
    <p className="draft-note" role="note">
      <b>Draf.</b> Teks bergaris putus-putus adalah tempat isi data asli. Ganti semuanya di <code>content.ts</code> sebelum situs ini dipublikasikan.
    </p>
  );
}

/** Navigasi atas. Di beranda tautannya ke bagian (#id) dan ikut penanda aktif; di halaman lain ke /#id. */
export function Header({ onHome, current }: { onHome: boolean; current?: string }) {
  const base = onHome ? "" : "/";
  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <a className="logo" href={onHome ? "#beranda" : "/"} aria-label={onHome ? "Kembali ke atas" : "Beranda"}>
          <Text>{c.handle}</Text>
        </a>
        <nav aria-label="Navigasi utama" data-spy={onHome ? "" : undefined}>
          <ul>
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`${base}#${s.id}`} aria-current={current === s.id ? "true" : undefined}>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="wrap footer">
      <p>© {new Date().getFullYear()} <Text>{c.name}</Text></p>
      <p className="prompt"><span className="sig">$</span> exit 0</p>
    </footer>
  );
}

type BarItem = { href: string; label: string; current?: boolean; download?: string };

/** Bottom bar untuk ponsel (disembunyikan di layar lebar lewat CSS). */
export function BottomBar({ items, spy }: { items: BarItem[]; spy?: boolean }) {
  return (
    <nav className="bottombar" aria-label="Navigasi cepat" data-spy={spy ? "" : undefined}>
      {items.map((it) => (
        <a key={it.href} href={it.href} download={it.download} aria-current={it.current ? "true" : undefined}>
          {it.label}
        </a>
      ))}
    </nav>
  );
}
