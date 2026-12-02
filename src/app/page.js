import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { getLandingPageContent } from "@/lib/supabase/queries";

export default async function Home() {
  const content = await getLandingPageContent();

  return (
    <>
      <Navbar profile={content.profile} />
      <main>
        <Hero profile={content.profile} />
        <About profile={content.profile} focusAreas={content.focusAreas} />
        <Skills categories={content.skillCategories} />
        <Projects projects={content.projects} />
        <Contact profile={content.profile} socialLinks={content.socialLinks} />
      </main>
      <Footer profile={content.profile} />
    </>
  );
}