import { Fragment } from "react";

/** Menampilkan teks; bagian di dalam [ ... ] diberi gaya placeholder (garis putus-putus). */
export function Text({ children }: { children: string }) {
  const parts = children.split(/(\[[^\]]+\])/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("[") ? (
          <span key={i} className="ph">
            {part}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

export const isPlaceholder = (s: string) => /\[[^\]]+\]/.test(s);
