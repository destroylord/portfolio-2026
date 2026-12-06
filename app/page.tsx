import { content as c } from "@/content";
import { Text } from "@/components/Text";
import { Motion } from "@/components/Motion";
import { BottomBar, DraftNote, Footer, Header } from "@/components/Chrome";

// Data terstruktur: membantu Google mengenali halaman ini sebagai profil seseorang.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: c.name,
  jobTitle: c.role,
  url: `${c.siteUrl}/`,
  address: { "@type": "PostalAddress", addressLocality: c.city, addressCountry: "ID" },
  sameAs: c.contact.filter((x) => x.href.startsWith("http")).map((x) => x.href),
};

function Prompt({ children }: { children: string }) {
  return (
    <p className="prompt reveal">
      <span className="sig">$</span> {children}
    </p>
  );
}

export default function Home() {
  const [featured, ...others] = c.projects;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      <a className="skip" href="#main">Langsung ke isi</a>
      <DraftNote />
      <Header onHome />

      <main id="main" className="wrap">
        <section id="beranda" className="hero" aria-labelledby="nama">
          <p className="prompt" data-typing aria-hidden="true">
            <span className="sig">$</span>
            <span className="typed" data-text="whoami">whoami</span>
          </p>
          <h1 id="nama" className="reveal"><Text>{c.name}</Text></h1>
          <p className="role reveal">
            {c.role}. <Text>{c.tagline}</Text>
          </p>
          <div className="actions reveal">
            <a className="btn primary" href="#proyek">Lihat proyek</a>
            <a className="btn" href="#kontak">Hubungi saya</a>
            {c.cvUrl && (
              <a className="btn" href={c.cvUrl} download={c.cvFileName}>
                Unduh CV <span className="btn-meta">PDF</span>
              </a>
            )}
          </div>
        </section>

        <section id="tentang" className="about" aria-labelledby="h-tentang">
          <div>
            <Prompt>cat tentang.md</Prompt>
            <h2 id="h-tentang" className="reveal">Tentang saya</h2>
            {c.about.map((p, i) => (
              <p key={i} className="reveal"><Text>{p}</Text></p>
            ))}
          </div>
          <dl className="facts reveal">
            {c.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd><Text>{f.value}</Text></dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="stack" aria-labelledby="h-stack">
          <Prompt>cat stack.txt</Prompt>
          <h2 id="h-stack" className="reveal">Tech stack</h2>
          <dl className="rows">
            {c.stack.map((s) => (
              <div key={s.label} className="reveal">
                <dt>{s.label}</dt>
                <dd><Text>{s.value}</Text></dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="proyek" aria-labelledby="h-proyek">
          <Prompt>ls proyek/</Prompt>
          <h2 id="h-proyek" className="reveal">Proyek pilihan</h2>

          {featured && (
            <article className="proj featured reveal">
              <h3><a href={`/proyek/${featured.slug}/`}><Text>{featured.name}</Text></a></h3>
              <p><Text>{featured.summary}</Text></p>
              <p className="tech"><Text>{featured.tech.join(" · ")}</Text></p>
              <p className="read-more">Baca cerita proyek</p>
            </article>
          )}

          <ul className="proj-list">
            {others.map((p) => (
              <li className="proj reveal" key={p.slug}>
                <h3><a href={`/proyek/${p.slug}/`}><Text>{p.name}</Text></a></h3>
                <p><Text>{p.summary}</Text></p>
                <p className="tech"><Text>{p.tech.join(" · ")}</Text></p>
                <p className="read-more">Baca cerita proyek</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="pengalaman" aria-labelledby="h-pengalaman">
          <Prompt>git log --oneline karier</Prompt>
          <h2 id="h-pengalaman" className="reveal">Pengalaman</h2>
          <ol className="log">
            {c.experience.map((job, i) => (
              <li key={i} className="reveal">
                <span className="hash">{i === 0 ? "HEAD" : `HEAD~${i}`}</span>
                <div>
                  <h3>
                    <Text>{job.role}</Text> <span className="at">di <Text>{job.place}</Text></span>
                  </h3>
                  <p className="when"><Text>{job.period}</Text></p>
                  {job.summary && <p className="summary"><Text>{job.summary}</Text></p>}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="kontak" className="contact" aria-labelledby="h-kontak">
          <Prompt>./kontak.sh</Prompt>
          <h2 id="h-kontak" className="reveal">Kontak</h2>
          <p className="contact-lead reveal">Ada proyek atau lowongan yang cocok? Kirim email atau WhatsApp, ceritakan singkat kebutuhannya.</p>
          <dl className="contact-list reveal">
            {c.contact.map((x) => (
              <div key={x.label}>
                <dt>{x.label}</dt>
                <dd>{x.href ? <a href={x.href}>{x.value}</a> : <Text>{x.value}</Text>}</dd>
              </div>
            ))}
            {c.cvUrl && (
              <div>
                <dt>cv</dt>
                <dd><a href={c.cvUrl} download={c.cvFileName}>Unduh CV (PDF)</a></dd>
              </div>
            )}
          </dl>
        </section>
      </main>

      <Footer />
      <BottomBar
        spy
        items={[
          { href: "#beranda", label: "Beranda" },
          { href: "#tentang", label: "Tentang" },
          { href: "#proyek", label: "Proyek" },
          { href: "#pengalaman", label: "Karier" },
          { href: "#kontak", label: "Kontak" },
        ]}
      />
      <Motion />
    </>
  );
}
