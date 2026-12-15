import PortfolioPrintView from "@/components/PortfolioPrintView";
import { defaultContent } from "@/lib/default-content";

export const metadata = {
  title: "Portfolio PDF Export | Muhamad Bagus Pradita Kalifatullah",
  robots: {
    index: false,
    follow: false,
  },
};

export default function PortfolioPdfPage() {
  return (
    <PortfolioPrintView
      profile={defaultContent.profile}
      skillCategories={defaultContent.skillCategories}
      projects={defaultContent.projects}
      workExperiences={defaultContent.workExperiences}
      educationHistory={defaultContent.educationHistory}
      awardsAndCertifications={defaultContent.awardsAndCertifications}
      socialLinks={defaultContent.socialLinks}
    />
  );
}
