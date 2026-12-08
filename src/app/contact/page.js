import Navbar from "@/components/Navbar";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { defaultContent } from "@/lib/default-content";

export const metadata = {
  title: "Contact | Bagus Pradita",
  description:
    "Get in touch with Muhamad Bagus Pradita Kalifatullah for full-stack development projects, internships, or technical collaborations.",
  openGraph: {
    title: "Contact | Muhamad Bagus Pradita Kalifatullah",
    description:
      "Reach out directly by email or connect on GitHub and LinkedIn.",
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar profile={defaultContent.profile} />
      <main id="main-content" className="flex-1 flex flex-col justify-center">
        <Contact
          profile={defaultContent.profile}
          socialLinks={defaultContent.socialLinks}
          headingLevel="h1"
          standalone
        />
      </main>
      <Footer profile={defaultContent.profile} />
    </div>
  );
}
