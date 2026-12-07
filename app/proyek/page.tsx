import type { Metadata } from "next";
import { content as c } from "@/content";
import { Motion } from "@/components/Motion";
import { ProjectList } from "@/components/Projects";
import { BottomBar, DraftNote, Footer, Header } from "@/components/Chrome";

const title = `Semua proyek · ${c.name}`;
const description = `${c.projects.length} proyek yang pernah dikerjakan ${c.name}, ${c.role}: dari sistem multi-cabang sampai integrasi perangkat.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/proyek/" },
  openGraph: { type: "website", title, description, url: "/proyek/", locale: "id_ID" },
  twitter: { card: "summary", title, description },
};

export default function ProjectsPage() {
  return (
    <>
      <a className="skip" href="#main">Langsung ke isi</a>
      <DraftNote />
      <Header onHome={false} current="proyek" />

      <main id="main" className="wrap case">
        <a className="back" href="/#proyek">Kembali ke beranda</a>

        <header className="case-head">
          <p className="prompt" data-typing aria-hidden="true">
            <span className="sig">$</span>
            <span className="typed" data-text="ls -la proyek/">ls -la proyek/</span>
          </p>
          <h1 className="reveal">Semua proyek</h1>
          <p className="lead reveal">
            {c.projects.length} proyek, dari aplikasi operasional bisnis sampai kompetisi. Pilih satu untuk membaca ceritanya:
            masalahnya, yang saya bangun, dan hasilnya.
          </p>
        </header>

        <section aria-label="Daftar proyek" className="all-projects">
          <ProjectList projects={c.projects} />
        </section>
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
