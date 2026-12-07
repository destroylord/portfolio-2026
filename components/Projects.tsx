import type { Project } from "@/content";
import { Text } from "@/components/Text";

/** Kartu proyek unggulan (paling besar). Seluruh kartu bisa diklik. */
export function FeaturedProject({ p }: { p: Project }) {
  return (
    <article className="proj featured reveal">
      <h3><a href={`/proyek/${p.slug}/`}><Text>{p.name}</Text></a></h3>
      <p><Text>{p.summary}</Text></p>
      <p className="tech"><Text>{p.tech.join(" · ")}</Text></p>
      <p className="read-more">Baca cerita proyek</p>
    </article>
  );
}

/** Daftar proyek. Dipakai di beranda dan di halaman /proyek/. */
export function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <ul className="proj-list">
      {projects.map((p) => (
        <li className="proj reveal" key={p.slug}>
          <h3><a href={`/proyek/${p.slug}/`}><Text>{p.name}</Text></a></h3>
          <p><Text>{p.summary}</Text></p>
          <p className="tech"><Text>{p.tech.join(" · ")}</Text></p>
          <p className="read-more">Baca cerita proyek</p>
        </li>
      ))}
    </ul>
  );
}
