import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { content as c } from "@/content";
import { Text, plain } from "@/components/Text";
import { Thread } from "@/components/Thread";
import { Motion } from "@/components/Motion";
import { BottomBar, DraftNote, Footer, Header } from "@/components/Chrome";

// Setiap proyek di content.ts mendapat halaman statis sendiri: /proyek/<slug>/
export const dynamicParams = false;

export function generateStaticParams() {
  return c.projects.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = c.projects.find((x) => x.slug === slug);
  if (!p) return {};
  const title = `${p.name} · ${c.name}`;
  const description = plain(p.lead);
  return {
    title,
    description,
    alternates: { canonical: `/proyek/${p.slug}/` },
    openGraph: { type: "article", title, description, url: `/proyek/${p.slug}/`, locale: "id_ID" },
    twitter: { card: "summary", title, description },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = c.projects.findIndex((x) => x.slug === slug);
  if (index < 0) notFound();
  const p = c.projects[index];
  const prev = c.projects[index - 1];
  const next = c.projects[index + 1];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: p.name,
    description: plain(p.lead),
    url: `${c.siteUrl}/proyek/${p.slug}/`,
    keywords: p.stack.map((s) => s.name).join(", "),
    author: { "@type": "Person", name: c.name, url: `${c.siteUrl}/` },
  };

  const sections: { id: string; title: string; body: string[] }[] = [
    { id: "masalah", title: "Masalahnya", body: p.story.problem },
    { id: "solusi", title: "Yang saya bangun", body: p.story.built },
    { id: "peran", title: "Peran saya", body: p.story.role },
  ];
  const after: typeof sections = [
    { id: "tantangan", title: "Tantangan", body: p.story.challenge },
    { id: "hasil", title: "Hasil dan pelajaran", body: p.story.result },
  ];

  // Penomoran thread berlanjut dari bagian pertama sampai terakhir (1/9, 2/9, ...).
  const story = [...sections, ...after];
  const total = story.reduce((n, s) => n + s.body.length, 0);
  const startOf = (id: string) => {
    let n = 1;
    for (const s of story) {
      if (s.id === id) break;
      n += s.body.length;
    }
    return n;
  };
  const renderStory = (s: (typeof sections)[number]) => (
    <section key={s.id} aria-labelledby={`h-${s.id}`}>
      <h2 id={`h-${s.id}`} className="reveal">{s.title}</h2>
      <Thread className="prose" posts={s.body} start={startOf(s.id)} total={total} />
    </section>
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a className="skip" href="#main">Langsung ke isi</a>
      <DraftNote />
      <Header onHome={false} current="proyek" />

      <main id="main" className="wrap case">
        <a className="back" href="/proyek/">Kembali ke semua proyek</a>

        <header className="case-head">
          <p className="prompt" data-typing aria-hidden="true">
            <span className="sig">$</span>
            <span className="typed" data-text={`cat proyek/${p.slug}/README.md`}>{`cat proyek/${p.slug}/README.md`}</span>
          </p>
          <h1 className="reveal"><Text>{p.name}</Text></h1>
          <p className="lead reveal"><Text>{p.lead}</Text></p>
          <dl className="meta reveal">
            {p.meta.map((m) => (
              <div key={m.label}>
                <dt>{m.label}</dt>
                <dd><Text>{m.value}</Text></dd>
              </div>
            ))}
          </dl>
          {p.demoUrl || p.sourceUrl ? (
            <p className="links reveal">
              {p.demoUrl && <a className="btn primary" href={p.demoUrl} target="_blank" rel="noopener">Lihat demo</a>}
              {p.sourceUrl && <a className="btn" href={p.sourceUrl} target="_blank" rel="noopener">Lihat kode</a>}
            </p>
          ) : (
            <p className="links pending reveal">Link demo dan kode menyusul</p>
          )}
        </header>

        {sections.map(renderStory)}

        <section aria-labelledby="h-stack">
          <h2 id="h-stack" className="reveal">Stack yang dipakai</h2>
          <dl className="rows">
            {p.stack.map((s, i) => (
              <div key={i} className="reveal">
                <dt><Text>{s.name}</Text></dt>
                <dd><Text>{s.why}</Text></dd>
              </div>
            ))}
          </dl>
        </section>

        {after.map(renderStory)}

        <nav className="pager" aria-label="Proyek lain">
          {prev && (
            <a className="prev" href={`/proyek/${prev.slug}/`}>
              <small>Sebelumnya</small>
              <span><Text>{prev.name}</Text></span>
            </a>
          )}
          {next && (
            <a className="next" href={`/proyek/${next.slug}/`}>
              <small>Berikutnya</small>
              <span><Text>{next.name}</Text></span>
            </a>
          )}
        </nav>
      </main>

      <Footer />
      <BottomBar
        items={[
          { href: "/#beranda", label: "Beranda" },
          { href: "/proyek/", label: "Proyek", current: true },
          { href: "/#kontak", label: "Kontak" },
          ...(c.cvUrl ? [{ href: c.cvUrl, label: "Unduh CV", download: c.cvFileName }] : []),
        ]}
      />
      <Motion />
    </>
  );
}
