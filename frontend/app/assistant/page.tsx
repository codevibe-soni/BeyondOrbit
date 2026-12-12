import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import ContinueExploring from "@/components/ContinueExploring";

export default function AssistantPage() {
  return (
    <div className="space-backdrop flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          badge="Upcoming RAG & LLM Module"
          breadcrumbLabel="AI Assistant"
          title="AI Space Assistant"
          description="Your future conversational research partner grounded in verified NASA mission data and astrophysics literature."
        />

        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl border border-purple-500/30 bg-slate-900/50 p-8 sm:p-10">
              <h2 className="text-xl font-semibold text-white sm:text-2xl">
                Planned Capabilities
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-slate-300 sm:text-base">
                <li>• Ask complex astronomy questions and receive source-cited answers.</li>
                <li>• Query indexed space research papers via vector search.</li>
                <li>• Summarize daily NASA discoveries in plain language.</li>
              </ul>
            </div>
          </div>
        </section>

        <ContinueExploring
          items={[
            {
              title: "Research Center",
              description: "Explore the document and knowledge base powering the assistant.",
              href: "/research",
            },
            {
              title: "Daily Space Discoveries",
              description: "View today's live NASA APOD with Hindi translation.",
              href: "/discoveries",
            },
          ]}
        />
      </main>
      <Footer />
    </div>
  );
}
