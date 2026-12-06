import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { FreelanceProjects } from "@/components/FreelanceProjects";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Skills } from "@/components/Skills";
import { site, socials } from "@/data/portfolio";
import { SITE_URL, BASE_PATH } from "@/lib/utils";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: "Full Stack Engineer",
  url: `${SITE_URL}${BASE_PATH}/`,
  address: { "@type": "PostalAddress", addressLocality: "Lima", addressCountry: "PE" },
  sameAs: socials.filter((s) => s.kind !== "email").map((s) => s.href),
  knowsAbout: ["Vue", "React", "Next.js", "TypeScript", "NestJS", "PostgreSQL", "AWS"],
};

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="contenido">
        <Hero />
        <About />
        <Skills />
        <FreelanceProjects />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\u003c") }}
      />
    </>
  );
}
