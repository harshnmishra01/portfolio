import { About } from "@/components/about";
import { Achievements } from "@/components/achievements";
import { Contact } from "@/components/contact";
import { Experience } from "@/components/experience";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { Nav } from "@/components/nav";
import { Projects } from "@/components/projects";
import { Skills } from "@/components/skills";
import { Stats } from "@/components/stats";
import { projects, site, skills } from "@/content/site";

/** schema.org Person + WebSite, so search engines can tie the site to Harsh's profiles. */
function JsonLd() {
  const sameAs = [site.github, site.linkedin].filter(Boolean);
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${site.url}/#person`,
        name: site.name,
        url: `${site.url}/`,
        email: `mailto:${site.email}`,
        telephone: site.phone.tel,
        image: `${site.url}/images/harsh-960.jpg`,
        jobTitle: site.current.title,
        worksFor: { "@type": "Organization", name: site.current.company },
        alumniOf: { "@type": "CollegeOrUniversity", name: "IIIT Bhubaneswar" },
        knowsAbout: skills.flatMap((g) => g.items).slice(0, 30),
        sameAs,
        description: site.description,
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: `${site.url}/`,
        name: `${site.name} | ${site.role}`,
        author: { "@id": `${site.url}/#person` },
        about: projects.map((p) => p.name),
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      // JSON-LD must be inline; the data is static and escaped for "<".
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export default function Home() {
  return (
    <>
      <JsonLd />
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Marquee />
        <About />
        <Stats />
        <Skills />
        <Experience />
        <Projects />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
