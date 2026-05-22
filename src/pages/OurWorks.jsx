import { useMemo, useState } from "react"
import {
  ArrowRight,
  Briefcase,
  LayoutDashboard,
  Rocket,
  Star,
  Zap,
} from "lucide-react"

const categories = [
  "All",
  "Web App",
  "Platform",
  "SaaS",
  "Mobile Web",
  "Dashboard",
]

const featuredWorks = [
  {
    title: "HostelHub",
    type: "Platform",
    tagline: "Hostel Booking Platform",
    description:
      "A modern hostel booking platform with real-time bed availability, traveler reviews, room comparisons, and secure bookings.",
    status: "Live",
    year: "2024",
    tags: ["React", "Node.js", "MongoDB", "Stripe"],
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "LuxStay Hotels",
    type: "Web App",
    tagline: "Premium Hotel Booking",
    description:
      "Luxury hotel reservation system featuring suite galleries, dynamic pricing, guest dashboards, and multi-property search.",
    status: "Live",
    year: "2024",
    tags: ["React", "TypeScript", "PostgreSQL", "Tailwind"],
    image:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "QuizMaster Pro",
    type: "SaaS",
    tagline: "Interactive Quiz Platform",
    description:
      "Gamified online quiz platform with real-time leaderboards, timed challenges, category-based quizzes, and insights.",
    status: "Live",
    year: "2024",
    tags: ["React", "Firebase", "Framer Motion", "WebSocket"],
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "InterviewAI",
    type: "SaaS",
    tagline: "AI-Powered Interview Prep",
    description:
      "AI-driven interview preparation platform with video mock interviews, instant feedback, scoring analytics, and coaching tools.",
    status: "Live",
    year: "2025",
    tags: ["React", "OpenAI", "Python", "WebRTC"],
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "LoanEase",
    type: "Dashboard",
    tagline: "Loan & Finance Manager",
    description:
      "Comprehensive fintech dashboard with EMI calculators, loan comparison tools, application tracking, and credit insights.",
    status: "Live",
    year: "2024",
    tags: ["React", "Chart.js", "Node.js", "Supabase"],
    image:
      "https://images.unsplash.com/photo-1511447333019-7c3e9aff0c74?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "EasyFindRide",
    type: "Platform",
    tagline: "Ride Sharing Platform",
    description:
      "Smart ride-sharing platform with route matching, real-time tracking, driver profiles, and seamless in-app booking.",
    status: "Live",
    year: "2024",
    tags: ["React", "Google Maps", "Socket.io", "Stripe"],
    image:
      "https://images.unsplash.com/photo-1504215680853-026ed2a45def?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "FitZone",
    type: "Web App",
    tagline: "Fitness & Gym Platform",
    description:
      "Gym membership and fitness tracking platform with workout plans, trainer profiles, class scheduling, and analytics.",
    status: "Completed",
    year: "2024",
    tags: ["Firebase", "Chart.js", "Tailwind"],
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "LearnFlow",
    type: "SaaS",
    tagline: "E-Learning Platform",
    description:
      "Online education platform with video courses, progress tracking, quizzes, certificates, and student-teacher collaboration.",
    status: "Live",
    year: "2025",
    tags: ["React", "Node.js", "AWS", "Stripe"],
    image:
      "https://images.unsplash.com/photo-1513258496099-48168024aec0?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Sklassics Wedding",
    type: "Platform",
    tagline: "Wedding Planning Suite",
    description:
      "A multi-faith wedding planning platform with vendor discovery, venue galleries, RSVP management, and event coordination.",
    status: "Live",
    year: "2024",
    tags: ["React", "Supabase", "Framer Motion", "Tailwind"],
    image:
      "https://images.unsplash.com/photo-1511688878356-4f95b4c63f3c?q=80&w=1200&auto=format&fit=crop",
  },
]

const processSteps = [
  {
    title: "Discovery",
    icon: Zap,
    description:
      "Understanding your vision, audience, and business goals through detailed consultation.",
  },
  {
    title: "Design",
    icon: Star,
    description:
      "Crafting stunning UI/UX with wireframes, prototypes, and pixel-perfect mockups.",
  },
  {
    title: "Development",
    icon: LayoutDashboard,
    description:
      "Building with modern tech stacks — React, TypeScript, Node.js, and more.",
  },
  {
    title: "Launch",
    icon: Rocket,
    description:
      "Deploying, testing, and optimizing for performance, SEO, and user experience.",
  },
]

export default function OurWorks() {
  const [selectedCategory, setSelectedCategory] = useState("All")

  const filteredWorks = useMemo(() => {
    if (selectedCategory === "All") return featuredWorks
    return featuredWorks.filter((work) => work.type === selectedCategory)
  }, [selectedCategory])

  return (
    <div className="min-h-screen bg-[#030712] text-white">
      <section className="relative overflow-hidden px-6 py-20 lg:px-16">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100px_100px]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top,rgba(248,113,113,0.18),transparent_40%)]" />

        <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="space-y-8">
            <div>
              <p className="text-sm uppercase tracking-[0.4em] text-red-400/80">OUR PORTFOLIO</p>
              <p className="mt-4 text-sm text-slate-500">
                Home <span className="mx-2">›</span> Works
              </p>
            </div>

            <div className="space-y-6">
              <h1 className="text-5xl font-semibold leading-tight text-white sm:text-6xl lg:text-7xl">
                Websites & Apps We&apos;ve
                <span className="block text-red-500">Designed & Built</span>
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-400 sm:text-xl">
                From hostels to fintech, AI platforms to ride-sharing — explore the diverse range of web solutions we’ve crafted for our clients.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <button className="rounded-full bg-red-500 px-8 py-4 text-base font-semibold text-white transition hover:bg-red-600">
                Start a Project
              </button>
              <button className="rounded-full border border-white/10 bg-white/5 px-8 py-4 text-base font-semibold text-white transition hover:border-red-500/40 hover:bg-white/10">
                View Designs
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-white/10 bg-[#07101f] px-6 py-6 text-center">
                <p className="text-4xl font-semibold text-red-500">12+</p>
                <p className="mt-2 text-sm text-slate-400">Projects</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-[#07101f] px-6 py-6 text-center">
                <p className="text-4xl font-semibold text-red-500">8+</p>
                <p className="mt-2 text-sm text-slate-400">Industries</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-[#07101f] px-6 py-6 text-center">
                <p className="text-4xl font-semibold text-red-500">100%</p>
                <p className="mt-2 text-sm text-slate-400">Client Satisfaction</p>
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <div className="absolute -right-8 top-10 hidden h-60 w-72 rounded-3xl border border-white/10 bg-[#09111f] p-5 shadow-[0_30px_80px_rgba(0,0,0,0.35)] lg:block">
              <p className="text-xs uppercase tracking-[0.4em] text-red-400/80">Hotel Website</p>
              <p className="mt-3 text-lg font-semibold text-white">Luxury booking site</p>
              <div className="mt-6 h-48 overflow-hidden rounded-3xl bg-slate-900">
                <img
                  src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=900&auto=format&fit=crop"
                  alt="Hotel Website"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="absolute left-0 top-60 hidden h-56 w-64 rounded-3xl border border-white/10 bg-[#09111f] p-5 shadow-[0_30px_80px_rgba(0,0,0,0.35)] lg:block">
              <p className="text-xs uppercase tracking-[0.4em] text-red-400/80">E-commerce</p>
              <p className="mt-3 text-lg font-semibold text-white">Shopping platform</p>
              <div className="mt-6 h-40 overflow-hidden rounded-3xl bg-slate-900">
                <img
                  src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=900&auto=format&fit=crop"
                  alt="Ecommerce platform"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="absolute right-0 top-[28rem] hidden h-44 w-56 rounded-3xl border border-white/10 bg-[#09111f] p-5 shadow-[0_30px_80px_rgba(0,0,0,0.35)] lg:block">
              <p className="text-xs uppercase tracking-[0.4em] text-red-400/80">Real Estate</p>
              <p className="mt-3 text-lg font-semibold text-white">Property listings</p>
              <div className="mt-6 h-28 overflow-hidden rounded-3xl bg-slate-900">
                <img
                  src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=900&auto=format&fit=crop"
                  alt="Real Estate"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[40px] border border-white/10 bg-[#09111f] p-6 shadow-[0_45px_120px_rgba(0,0,0,0.35)] sm:p-8 lg:p-10">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(248,113,113,0.16),transparent_30%)]" />
              <div className="relative">
                <div className="mb-4 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-red-300">
                  <Briefcase className="h-4 w-4" />
                  Works
                </div>
                <div className="overflow-hidden rounded-[32px] border border-white/10 bg-slate-950/80 shadow-[0_30px_90px_rgba(0,0,0,0.4)]">
                  <img
                    src="https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1200&auto=format&fit=crop"
                    alt="Hostel booking platform"
                    className="h-[420px] w-full object-cover sm:h-[520px]"
                  />
                </div>
                <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-400">
                  <span className="rounded-full bg-white/5 px-3 py-2">Full-stack platform</span>
                  <span className="rounded-full bg-white/5 px-3 py-2">2024</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 pb-24 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <div className="mb-4 inline-flex rounded-full border border-red-500/20 bg-red-500/10 px-4 py-2 text-sm tracking-[0.32em] text-red-400">
              PROJECTS
            </div>
            <h2 className="text-4xl font-semibold text-white sm:text-5xl">Featured Works</h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
              Each project is crafted with attention to detail, performance, and user experience.
            </p>
          </div>

          <div className="mb-10 flex flex-wrap items-center justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full border px-5 py-3 text-sm font-semibold transition ${
                  selectedCategory === category
                    ? "border-red-500 bg-red-500/15 text-red-400"
                    : "border-white/10 bg-[#08101f] text-slate-300 hover:border-red-500/40 hover:text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredWorks.map((work) => (
              <div
                key={work.title}
                className="overflow-hidden rounded-3xl border border-white/10 bg-[#07101f] shadow-[0_30px_80px_rgba(0,0,0,0.25)] transition hover:-translate-y-1 hover:border-red-500/30"
              >
                <div className="relative overflow-hidden bg-slate-900">
                  <img
                    src={work.image}
                    alt={work.title}
                    className="h-64 w-full object-cover transition duration-500 hover:scale-105"
                  />
                  <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-black/50 px-3 py-2 text-xs uppercase tracking-[0.28em] text-red-300 backdrop-blur">
                    {work.type}
                  </div>
                  <div className="absolute right-5 top-5 flex items-center gap-2 rounded-full bg-black/50 px-3 py-2 text-xs text-slate-200 backdrop-blur">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    {work.status}
                  </div>
                </div>
                <div className="space-y-4 p-6">
                  <div>
                    <p className="text-sm uppercase tracking-[0.32em] text-red-400/80">{work.type}</p>
                    <h3 className="mt-3 text-2xl font-semibold text-white">{work.title}</h3>
                  </div>
                  <p className="text-sm leading-7 text-slate-400">{work.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {work.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-sm text-slate-400">
                    <span>{work.year}</span>
                    <button className="inline-flex items-center gap-2 text-red-400 transition hover:text-red-300">
                      View Case
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-24 lg:px-16">
        <div className="mx-auto max-w-7xl rounded-[36px] border border-white/10 bg-[#09101b] p-10 text-center shadow-[0_40px_120px_rgba(0,0,0,0.3)] sm:p-14">
          <p className="text-sm uppercase tracking-[0.36em] text-red-400/80">Want to see more?</p>
          <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">Explore More Websites</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-400">
            Visit sklassicsworks.com to view more website designs and live examples.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:justify-center">
            <button className="rounded-full bg-red-500 px-8 py-4 text-base font-semibold text-white transition hover:bg-red-600">
              Start a Project
            </button>
            <a
              href="https://sklassicsworks.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-8 py-4 text-base font-semibold text-white transition hover:border-red-500/40 hover:bg-white/10"
            >
              Visit sklassicsworks.com
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <section className="px-6 pb-24 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <div className="mb-4 inline-flex rounded-full border border-red-500/20 bg-red-500/10 px-4 py-2 text-sm tracking-[0.32em] text-red-400">
              PROCESS
            </div>
            <h2 className="text-4xl font-semibold text-white sm:text-5xl">How We Build</h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-400">
              Our proven development process ensures quality delivery every time.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {processSteps.map((step) => (
              <div key={step.title} className="rounded-3xl border border-white/10 bg-[#07101f] p-8 text-center transition hover:-translate-y-1 hover:border-red-500/30">
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-500/10 text-red-400">
                  <step.icon className="h-7 w-7" />
                </div>
                <h3 className="text-2xl font-semibold text-white">{step.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-400">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-24 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-4">
          <div className="rounded-3xl border border-white/10 bg-[#07101f] p-8 text-center">
            <p className="text-4xl font-semibold text-red-500">50+</p>
            <p className="mt-3 text-sm text-slate-400">Projects Delivered</p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-[#07101f] p-8 text-center">
            <p className="text-4xl font-semibold text-red-500">30+</p>
            <p className="mt-3 text-sm text-slate-400">AI Solutions</p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-[#07101f] p-8 text-center">
            <p className="text-4xl font-semibold text-red-500">100+</p>
            <p className="mt-3 text-sm text-slate-400">Happy Clients</p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-[#07101f] p-8 text-center">
            <p className="text-4xl font-semibold text-red-500">5+</p>
            <p className="mt-3 text-sm text-slate-400">Years Experience</p>
          </div>
        </div>
      </section>
    </div>
  )
}
