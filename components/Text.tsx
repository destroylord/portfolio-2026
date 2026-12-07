import { Fragment, type ReactNode } from "react";

/*
  Format ringan untuk teks di content.ts:
    **tebal**     poin penting
    *miring*      istilah atau nada
    ==sorot==     angka dan hasil kunci (diberi sorotan aksen)
    `kode`        nama teknis
    [ ... ]       placeholder (garis putus-putus)
  Format bisa bersarang satu tingkat, misalnya **hasil ==20%==**.
*/
const TOKEN = /(\*\*[^*]+\*\*|==[^=]+==|\*[^*\s][^*]*\*|`[^`]+`|\[[^\]]+\])/g;

function parse(text: string, keyPrefix = ""): ReactNode[] {
  return text
    .split(TOKEN)
    .filter(Boolean)
    .map((part, i) => {
      const key = `${keyPrefix}${i}`;
      if (part.startsWith("**") && part.endsWith("**") && part.length > 4)
        return <strong key={key}>{parse(part.slice(2, -2), `${key}-`)}</strong>;
      if (part.startsWith("==") && part.endsWith("==") && part.length > 4)
        return <mark key={key}>{parse(part.slice(2, -2), `${key}-`)}</mark>;
      if (part.startsWith("*") && part.endsWith("*") && part.length > 2)
        return <em key={key}>{parse(part.slice(1, -1), `${key}-`)}</em>;
      if (part.startsWith("`") && part.endsWith("`") && part.length > 2)
        return <code key={key}>{part.slice(1, -1)}</code>;
      if (part.startsWith("[") && part.endsWith("]"))
        return <span key={key} className="ph">{part}</span>;
      return <Fragment key={key}>{part}</Fragment>;
    });
}

/** Menampilkan teks dengan format ringan (lihat komentar di atas). */
export function Text({ children }: { children: string }) {
  return <>{parse(children)}</>;
}

/** Teks tanpa tanda format, untuk meta description, JSON-LD, dan atribut. */
export const plain = (s: string) => s.replace(/\*\*|==|`/g, "").replace(/\*([^*\s][^*]*)\*/g, "$1");

export const isPlaceholder = (s: string) => /\[[^\]]+\]/.test(s);
