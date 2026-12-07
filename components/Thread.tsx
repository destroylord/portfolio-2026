import { content as c } from "@/content";
import { Text } from "@/components/Text";

const initials = c.name
  .split(/\s+/)
  .slice(0, 2)
  .map((w) => w[0])
  .join("")
  .toUpperCase();

/**
 * Paragraf yang di ponsel tampil seperti thread: avatar, nama, nomor urut (1/5),
 * dan garis penghubung antar-post. Di layar lebar tampil sebagai paragraf biasa.
 * `start` dan `total` dipakai supaya penomoran bisa berlanjut antar-bagian.
 */
export function Thread({
  posts,
  start = 1,
  total,
  className = "",
}: {
  posts: string[];
  start?: number;
  total?: number;
  className?: string;
}) {
  const all = total ?? posts.length;
  return (
    <div className={`thread ${className}`.trim()}>
      {posts.map((t, i) => (
        <div key={i} className="post reveal">
          <span className="avatar" aria-hidden="true">{initials}</span>
          <div className="post-body">
            <p className="post-head" aria-hidden="true">
              <b>{c.name}</b>
              <span className="post-handle">@{c.handle}</span>
              {all > 1 && <span className="post-num">{start + i}/{all}</span>}
            </p>
            <p className="post-text"><Text>{t}</Text></p>
          </div>
        </div>
      ))}
    </div>
  );
}
