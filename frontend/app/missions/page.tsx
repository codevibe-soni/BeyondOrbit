import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import ContinueExploring from "@/components/ContinueExploring";

interface GlobalMission {
  name: string;
  domain: string;
  agency: string;
  dates: string;
  status: "Completed" | "Active" | "Planned";
  studied: string;
  significance: string;
  source: string;
}

const globalMissions: GlobalMission[] = [
  {
    name: "Chandrayaan-3",
    domain: "Lunar & Planetary Science",
    agency: "ISRO",
    dates: "2023",
    status: "Completed",
    studied: "Lunar south polar regolith, surface temperature gradients, and elemental composition (sulfur, aluminum, calcium, iron).",
    significance: "Demonstrated precision soft landing near the lunar south pole and confirmed sulfur presence in situ.",
    source: "ISRO Science Data Archive",
  },
  {
    name: "Aditya-L1",
    domain: "Solar Physics",
    agency: "ISRO",
    dates: "2023 – Present",
    status: "Active",
    studied: "Solar corona, chromosphere, coronal mass ejections (CMEs), and solar wind particles from Lagrange Point L1.",
    significance: "Provides continuous, unobstructed observations of solar storms that can affect Earth's space weather.",
    source: "ISRO / IIA",
  },
  {
    name: "Mars Orbiter Mission (Mangalyaan)",
    domain: "Planetary Science",
    agency: "ISRO",
    dates: "2013 – 2022",
    status: "Completed",
    studied: "Martian surface morphology, mineralogy, and upper-atmosphere escape processes.",
    significance: "Delivered long-duration orbital observations of Mars's atmosphere and dust storms.",
    source: "ISRO",
  },
  {
    name: "Gaganyaan",
    domain: "Human Spaceflight",
    agency: "ISRO",
    dates: "Upcoming",
    status: "Planned",
    studied: "Crew module life-support systems, orbital flight safety, and microgravity human research.",
    significance: "Establishes indigenous human spaceflight capability in low Earth orbit.",
    source: "ISRO",
  },
  {
    name: "James Webb Space Telescope (JWST)",
    domain: "Astrophysics & Exoplanets",
    agency: "NASA / ESA / CSA",
    dates: "2021 – Present",
    status: "Active",
    studied: "Infrared spectra of early galaxies, star-forming nebulae, and exoplanet atmospheres.",
    significance: "Reveals galaxy formation in the early universe and chemical signatures (H₂O, CO₂, CH₄) on distant worlds.",
    source: "NASA / STScI / ESA",
  },
  {
    name: "Parker Solar Probe",
    domain: "Solar Physics",
    agency: "NASA",
    dates: "2018 – Present",
    status: "Active",
    studied: "In-situ magnetic fields, plasma waves, and energetic particles inside the Sun's corona.",
    significance: "Helps explain why the solar corona is millions of degrees hotter than the Sun's visible surface.",
    source: "NASA / JHUAPL",
  },
  {
    name: "Euclid",
    domain: "Astrophysics & Cosmology",
    agency: "ESA",
    dates: "2023 – Present",
    status: "Active",
    studied: "Weak gravitational lensing and large-scale galaxy clustering across billions of light-years.",
    significance: "Maps the geometry of the dark universe to constrain dark matter and dark energy.",
    source: "ESA",
  },
  {
    name: "Hayabusa2",
    domain: "Asteroids & Comets",
    agency: "JAXA",
    dates: "2014 – Present (Extended)",
    status: "Active",
    studied: "Subsurface samples returned from carbonaceous asteroid Ryugu.",
    significance: "Preserved pristine organic molecules and hydrated minerals from the early solar system.",
    source: "JAXA",
  },
];

export default function MissionsPage() {
  return (
    <div className="space-backdrop flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <PageHeader
          badge="Global Space Research"
          breadcrumbLabel="Missions"
          title="Global Space Missions & Discoveries"
          description="Explore scientific missions from ISRO, NASA, ESA, JAXA, and international research collaborations—organized by what they study and why it matters."
        />

        <section className="py-12 sm:py-16">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:px-8">
            {globalMissions.map((mission) => (
              <article
                key={mission.name}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/50 p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-medium uppercase tracking-wider text-sky-400">
                      {mission.domain}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                        mission.status === "Active"
                          ? "border border-emerald-500/30 bg-emerald-500/15 text-emerald-300"
                          : mission.status === "Planned"
                            ? "border border-purple-500/30 bg-purple-500/15 text-purple-300"
                            : "border border-slate-700 bg-slate-800 text-slate-300"
                      }`}
                    >
                      {mission.status}
                    </span>
                  </div>

                  <h2 className="mt-3 text-xl font-semibold text-white">
                    {mission.name}
                  </h2>
                  <p className="mt-1 font-mono text-xs text-slate-400">
                    {mission.agency} · {mission.dates}
                  </p>

                  <div className="mt-4 space-y-2 text-sm leading-relaxed text-slate-300">
                    <p>
                      <strong className="text-slate-200">Studied: </strong>
                      {mission.studied}
                    </p>
                    <p>
                      <strong className="text-slate-200">Why it matters: </strong>
                      {mission.significance}
                    </p>
                  </div>
                </div>

                <p className="mt-4 border-t border-slate-800/80 pt-3 font-mono text-[11px] text-slate-500">
                  Source: {mission.source}
                </p>
              </article>
            ))}
          </div>
        </section>

        <ContinueExploring
          items={[
            {
              title: "Daily Space Discoveries",
              description: "Explore today's live Astronomy Picture of the Day.",
              href: "/discoveries",
            },
            {
              title: "Near-Earth Asteroid Tracker",
              description: "Monitor live Near-Earth Objects and orbital trajectories.",
              href: "/asteroids",
            },
          ]}
        />
      </main>
      <Footer />
    </div>
  );
}
