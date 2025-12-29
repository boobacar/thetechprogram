import { useState } from "react";
import dabiaImg from "./assets/dabia.png";
import miroirImg from "./assets/miroir-foncier.png";
import eaxImg from "./assets/eaxperience.png";
import logo from "./assets/logo.jpeg";
import emailjs from "emailjs-com";

const sendEmail = (e) => {
  e.preventDefault();

  emailjs
    .sendForm(
      "service_1s8mvul",
      "template_29wjb32",
      e.target,
      "Pnve7l9Hxe0xheaNE"
    )
    .then(() => {
      alert("Message sent successfully!");
      e.target.reset();
    })
    .catch((error) => {
      console.error("EmailJS Error:", error);
    });
};

const navigation = [
  { id: "home", label: "Home" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

const heroStats = [
  { label: "Experience", value: "12+ years" },
  { label: "Launch velocity", value: "2-6 weeks avg" },
  { label: "Client support", value: "24/7" },
];

const heroPills = [
  "Web Experiences",
  "Applied AI",
  "Product Growth",
  "Strategy Sprints",
];

const services = [
  {
    title: "Signature Websites",
    description:
      "High-polish marketing, e-commerce, and product sites that feel cinematic and load at lightning speed.",
    bullets: [
      "Headless & CMS builds",
      "3D/interactive moments",
      "Accessibility scoring",
    ],
  },
  {
    title: "Applied AI & Automation",
    description:
      "Copilots, workflow automation, and data copilots engineered to your stack with measurable ROI.",
    bullets: ["AI assistants", "Ops automation", "Data copilots"],
  },
  {
    title: "Product Growth & Optimization",
    description:
      "Experimentation programs, lifecycle automation, and analytics ecosystems that compound results.",
    bullets: [
      "Conversion research",
      "Lifecycle automation",
      "Attribution dashboards",
    ],
  },
];

const projects = [
  {
    name: "Clinique Dentaire DABIA",
    href: "https://www.cliniquedentairedabia.com",
    description:
      "Immersive French-language experience with SEO-rich pages for implants, orthodontie, urgences and a bilingual booking flow that mirrors DABIA’s premium care à Dakar.",
    tags: ["Healthcare", "SEO", "Booking"],
    image: dabiaImg,
  },
  {
    name: "Miroir Foncier",
    href: "https://www.miroirfoncier.com",
    description:
      "Real-estate command center for vente, location et aménagement with CRM-ready lead capture, market stats, and multilingual trust signals for Senegalese investors.",
    tags: ["Real Estate", "Lead Gen", "Multilingual"],
    image: miroirImg,
  },
  {
    name: "EAxperience Coaching",
    href: "https://eaxperiences-site.webflow.io",
    description:
      "Webflow build for a NYC performance coach featuring bold hero creative, detailed service stacks, embedded YouTube showcases, and social funnels to drive community.",
    tags: ["Coaching", "Webflow", "Content"],
    image: eaxImg,
  },
];

const values = [
  {
    title: "Flagship energy",
    detail:
      "Every engagement receives a cinematic creative direction sprint plus performance modeling.",
  },
  {
    title: "Integrated ops",
    detail:
      "Design, engineering, AI, and data teams collaborate in one war-room from kickoff to launch.",
  },
  {
    title: "Transparent velocity",
    detail:
      "Weekly film-room reviews, KPI dashboards, and async status loops keep momentum tangible.",
  },
];

const contactDetails = [
  { label: "Address", value: "Easton, PA / New York City, NY" },
  { label: "Phone", value: "+1 (835) 265-6514" },
  { label: "Email", value: "info@thetechprogram.com" },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#01030f] text-white">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-[500px] bg-gradient-to-b from-primary via-transparent to-transparent opacity-80 blur-[120px]" />
        <div className="absolute left-1/4 top-20 h-72 w-72 rounded-full bg-accent/10 blur-[120px]" />
        <div className="absolute right-0 bottom-0 h-96 w-96 translate-x-1/3 translate-y-1/3 rounded-full bg-primary/40 blur-[200px]" />
      </div>

      <header className="sticky top-4 z-20 px-4">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 rounded-full border border-white/10 bg-black/40 px-6 py-3 backdrop-blur">
          <div className="flex items-center gap-3">
            <img
              src={logo}
              alt="The Tech Program logo"
              className="h-11 w-11 rounded-full border border-white/20 object-cover"
            />
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-white/60">
                The Tech Program
              </p>
              <p className="text-sm font-semibold text-white">
                Web · AI · Growth
              </p>
            </div>
          </div>
          <nav className="hidden items-center gap-6 text-xs font-semibold uppercase tracking-[0.2em] lg:flex">
            {navigation.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-white/70 transition-colors duration-300 hover:text-accent"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-label="Toggle navigation"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-transform duration-300 hover:-translate-y-0.5 hover:border-accent hover:shadow-[0_20px_45px_rgba(0,180,216,0.35)] lg:hidden"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span className="flex h-4 w-4 flex-col justify-between">
                <span className="h-0.5 w-full bg-white" />
                <span className="h-0.5 w-full bg-white" />
                <span className="h-0.5 w-full bg-white" />
              </span>
            </button>
            <a
              href="#contact"
              className="rounded-full bg-white px-5 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-primary transition-transform duration-300 hover:-translate-y-0.5 hover:bg-slate-100 hover:shadow-[0_20px_45px_rgba(0,180,216,0.35)]"
            >
              Start a build
            </a>
          </div>
        </div>
        {menuOpen && (
          <div className="mx-auto mt-3 max-w-6xl rounded-3xl border border-white/10 bg-black/70 p-6 backdrop-blur lg:hidden">
            <nav className="flex flex-col gap-4 text-sm font-semibold uppercase tracking-[0.3em]">
              {navigation.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="text-white/80 transition-colors duration-300 hover:text-accent"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        )}
      </header>

      <main className="relative z-10">
        <section id="home" className="px-6 py-28">
          <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="text-xs uppercase tracking-[0.8em] text-accent">
                Boutique Tech Studio
              </p>
              <h1 className="mt-6 text-4xl font-semibold leading-tight text-white md:text-6xl">
                We craft wow-worthy digital products that feel bespoke, move
                fast, and scale revenue.
              </h1>
              <p className="mt-6 text-lg text-white/70">
                The Tech Program guides founders and enterprises from concept to
                launch with cinematic websites, applied AI copilots, and
                compounding growth systems—all under one roof.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {heroPills.map((pill) => (
                  <span
                    key={pill}
                    className="rounded-full border border-white/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.3em] text-white/80"
                  >
                    {pill}
                  </span>
                ))}
              </div>
              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="#services"
                  className="rounded-full bg-gradient-to-r from-white to-accent px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-primary transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_45px_rgba(0,180,216,0.35)]"
                >
                  Explore services
                </a>
                <a
                  href="#projects"
                  className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-white/80 transition-transform duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-white hover:shadow-[0_20px_45px_rgba(0,180,216,0.35)]"
                >
                  View projects
                </a>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -left-8 -top-8 h-16 w-16 rounded-full border border-white/20" />
              <div className="absolute -right-10 bottom-0 h-24 w-24 rounded-full border border-white/20" />
              <div className="relative rounded-[36px] border border-white/10 bg-white/5 p-8 backdrop-blur">
                <p className="text-xs uppercase tracking-[0.5em] text-white/60">
                  Inside the studio
                </p>
                <h3 className="mt-4 text-2xl font-semibold text-white">
                  Dual HQ: Easton, PA + New York City, NY
                </h3>
                <p className="mt-4 text-sm text-white/70">
                  War-room style collaboration with designers, engineers, AI
                  specialists, and growth strategists embedded directly with
                  your roadmap.
                </p>
                <div className="mt-8 grid gap-4 md:grid-cols-3">
                  {heroStats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-2xl border border-white/10 bg-black/30 p-4"
                    >
                      <p className="text-[0.65rem] uppercase tracking-[0.4em] text-white/50">
                        {stat.label}
                      </p>
                      <p className="mt-2 text-lg font-semibold text-white">
                        {stat.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.8em] text-accent">
                  Services
                </p>
                <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
                  Strategy, design, engineering, and growth woven together.
                </h2>
              </div>
              <p className="text-base text-white/70 lg:max-w-xl">
                A single partner for concepting, prototyping, hardening, and
                scaling your next digital product or transformation initiative.
              </p>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {services.map((service) => (
                <article
                  key={service.title}
                  className="group rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 via-white/5 to-transparent p-6 shadow-2xl shadow-primary/20 transition hover:-translate-y-1"
                >
                  <div className="inline-flex rounded-full border border-white/20 px-3 py-1 text-[0.65rem] uppercase tracking-[0.4em] text-white/70">
                    {service.title.split(" ")[0]}
                  </div>
                  <h3 className="mt-4 text-2xl font-semibold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-4 text-sm text-white/70">
                    {service.description}
                  </p>
                  <ul className="mt-6 space-y-3 text-sm text-white/80">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="px-6 py-24">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 flex flex-col gap-4">
              <p className="text-xs uppercase tracking-[0.8em] text-accent">
                Some of our projects
              </p>
              <h2 className="text-3xl font-semibold md:text-4xl">
                Launches with a proven wow-factor.
              </h2>
              <p className="text-base text-white/70">
                Healthcare, real estate, performance coaching—each experience is
                grounded in real user journeys, living brand systems, and
                measurable conversions.
              </p>
            </div>
            <div className="space-y-10">
              {projects.map((project, index) => (
                <article
                  key={project.name}
                  className="overflow-hidden rounded-[36px] border border-white/10 bg-white/5 shadow-2xl shadow-primary/20 transition hover:-translate-y-1"
                >
                  <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
                    <div className="relative">
                      <img
                        src={project.image}
                        alt={project.name}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                      <span className="absolute left-6 top-6 rounded-full bg-black/60 px-4 py-1 text-xs font-semibold uppercase tracking-[0.4em] text-white/70">
                        Case 0{index + 1}
                      </span>
                    </div>
                    <div className="flex flex-col gap-6 p-8">
                      <div>
                        <p className="text-sm uppercase tracking-[0.4em] text-white/60">
                          {project.tags.join(" · ")}
                        </p>
                        <h3 className="mt-3 text-2xl font-semibold text-white">
                          {project.name}
                        </h3>
                        <p className="mt-4 text-sm text-white/70">
                          {project.description}
                        </p>
                      </div>
                      <div className="mt-auto flex flex-wrap items-center gap-3">
                        {project.tags.map((tag) => (
                          <span
                            key={`${project.name}-${tag}`}
                            className="rounded-full border border-white/20 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-white/70"
                          >
                            {tag}
                          </span>
                        ))}
                        <a
                          href={project.href}
                          target="_blank"
                          rel="noreferrer"
                          className="ml-auto rounded-full border border-white/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.3em] text-accent transition-transform duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-white hover:shadow-[0_20px_45px_rgba(0,180,216,0.35)]"
                        >
                          Visit site →
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="px-6 py-24">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="text-xs uppercase tracking-[0.8em] text-accent">
                About us
              </p>
              <h2 className="mt-4 text-3xl font-semibold md:text-4xl">
                Boutique team. Enterprise discipline.
              </h2>
              <p className="mt-5 text-base text-white/70">
                We have spent the last decade shipping digital flagships for
                healthcare networks, global NGOs, and hyper-growth startups. Our
                team spans product strategy, full-stack engineering, AI, and
                growth marketing so you never lose momentum when moving between
                discovery, design, and deployment.
              </p>
              <div className="mt-10 grid gap-6">
                {values.map((value) => (
                  <div
                    key={value.title}
                    className="rounded-3xl border border-white/10 bg-black/30 p-6"
                  >
                    <p className="text-xs uppercase tracking-[0.4em] text-accent">
                      {value.title}
                    </p>
                    <p className="mt-3 text-sm text-white/80">{value.detail}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[32px] border border-white/10 bg-gradient-to-b from-white/10 to-transparent p-10">
              <p className="text-xs uppercase tracking-[0.4em] text-white/50">
                Quick metrics
              </p>
              <div className="mt-8 grid gap-6">
                <div>
                  <p className="text-5xl font-semibold text-white">120+</p>
                  <p className="mt-2 text-sm text-white/60">Global launches</p>
                </div>
                <div>
                  <p className="text-5xl font-semibold text-white">$4M</p>
                  <p className="mt-2 text-sm text-white/60">
                    Automation savings generated in 2024
                  </p>
                </div>
                <div>
                  <p className="text-5xl font-semibold text-white">98%</p>
                  <p className="mt-2 text-sm text-white/60">Client retention</p>
                </div>
              </div>
              <div className="mt-10 rounded-2xl border border-white/10 bg-black/50 p-6">
                <p className="text-sm text-white/70">
                  “They operate like an internal SWAT team—pairing beautiful
                  design with performance rigor we only expect from Fortune 100
                  vendors.”
                </p>
                <p className="mt-4 text-xs uppercase tracking-[0.4em] text-white/50">
                  SVP Technology · Enterprise Healthcare Network
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="px-6 pb-28">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="rounded-[32px] border border-white/10 bg-gradient-to-b from-primary to-black/60 p-10">
              <p className="text-xs uppercase tracking-[0.8em] text-accent">
                Get in touch
              </p>
              <h2 className="mt-4 text-3xl font-semibold">
                Ready for a wow-worthy launch?
              </h2>
              <p className="mt-4 text-sm text-white/70">
                Share your roadmap and we will return a tailored blueprint
                within one business day.
              </p>
              <div className="mt-8 space-y-5">
                {contactDetails.map((detail) => (
                  <div key={detail.label}>
                    <p className="text-xs uppercase tracking-[0.5em] text-white/50">
                      {detail.label}
                    </p>
                    <p className="mt-1 text-lg font-semibold text-white">
                      {detail.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <form
              onSubmit={sendEmail}
              className="rounded-[32px] border border-white/10 bg-white/5 p-10 backdrop-blur"
            >
              <div className="grid gap-6">
                <label className="text-sm font-semibold uppercase tracking-[0.4em] text-white/70">
                  Full Name
                  <input
                    type="text"
                    name="full_name"
                    placeholder="Alex Taylor"
                    required
                    className="mt-3 w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-accent focus:outline-none"
                  />
                </label>

                <label className="text-sm font-semibold uppercase tracking-[0.4em] text-white/70">
                  Work Email
                  <input
                    type="email"
                    name="work_email"
                    placeholder="you@company.com"
                    required
                    className="mt-3 w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-accent focus:outline-none"
                  />
                </label>

                <label className="text-sm font-semibold uppercase tracking-[0.4em] text-white/70">
                  Project Goals
                  <textarea
                    rows="4"
                    name="project_goals"
                    placeholder="Website refresh, AI assistant, growth audit..."
                    required
                    className="mt-3 w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-accent focus:outline-none"
                  />
                </label>

                <button
                  type="submit"
                  className="rounded-full bg-white px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-primary transition-transform duration-300 hover:-translate-y-0.5 hover:bg-slate-100 hover:shadow-[0_20px_45px_rgba(0,180,216,0.35)]"
                >
                  Send request
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 px-6 py-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 text-sm text-white/60 md:flex-row md:items-center md:justify-between">
          <span>
            &copy; {new Date().getFullYear()} The Tech Program. All rights
            reserved.
          </span>
          <div className="flex gap-6">
            <a href="#services" className="hover:text-white">
              Services
            </a>
            <a href="#projects" className="hover:text-white">
              Projects
            </a>
            <a href="#contact" className="hover:text-white">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
