import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import HomeContactCta from "@/components/HomeContactCta";
import Footer from "@/components/Footer";
import { defaultContent } from "@/lib/default-content";

export default function Home() {
  const content = defaultContent;

  return (
    <>
      <Navbar profile={content.profile} />
      <main id="main-content">
        <Hero profile={content.profile} />
        <About profile={content.profile} focusAreas={content.focusAreas} />
        <Skills categories={content.skillCategories} />
        <Projects projects={content.projects} limit={2} />
        <HomeContactCta profile={content.profile} />
      </main>
      <Footer profile={content.profile} />
    </>
  );
}