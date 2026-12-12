import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import ResearchSection from "@/components/ResearchSection";
import ContinueExploring from "@/components/ContinueExploring";

export default function ResearchPage() {
  return (
    <div className="space-backdrop flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          badge="Scientific Knowledge Base"
          breadcrumbLabel="Research"
          title="BeyondOrbit Research Center"
          description="A dedicated workspace for indexing, querying, and understanding space science papers and mission reports."
        />
        <ResearchSection />
        <ContinueExploring
          items={[
            {
              title: "AI Space Assistant",
              description: "See how RAG will power conversational paper analysis.",
              href: "/assistant",
            },
            {
              title: "Daily Space Discoveries",
              description: "Explore live NASA APOD imagery and explanations.",
              href: "/discoveries",
            },
          ]}
        />
      </main>
      <Footer />
    </div>
  );
}
