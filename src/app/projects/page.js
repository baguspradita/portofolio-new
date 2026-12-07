import Navbar from "@/components/Navbar";
import ProjectsCatalog from "@/components/ProjectsCatalog";
import Footer from "@/components/Footer";
import { defaultContent } from "@/lib/default-content";

export const metadata = {
  title: "Projects | Bagus Pradita",
  description:
    "Selected full-stack web systems, mobile-connected APIs, and RESTful backend projects built by Muhamad Bagus Pradita Kalifatullah.",
  openGraph: {
    title: "Projects | Muhamad Bagus Pradita Kalifatullah",
    description:
      "Selected full-stack web systems, mobile-connected APIs, and RESTful backend projects.",
    type: "website",
  },
};

export default function ProjectsPage() {
  return (
    <>
      <Navbar profile={defaultContent.profile} />
      <main id="main-content">
        <ProjectsCatalog projects={defaultContent.projects} />
      </main>
      <Footer profile={defaultContent.profile} />
    </>
  );
}
