import {
  ArrowRight,
  Award,
  Bolt,
  CheckCircle,
  Cloud,
  Database,
  HardDrive,
  Layers,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Zap,
} from "lucide-react"

const heroStats = [
  { label: "Workshop Topics", value: "10+" },
  { label: "Students Trained", value: "500+" },
  { label: "Colleges Partnered", value: "15+" },
  { label: "Success Rate", value: "95%" },
]

const strengthCards = [
  {
    title: "Hands-On Learning",
    description: "Practical, industry-ready skills through immersive learning experiences across all tech domains.",
    icon: Bolt,
    accent: "bg-emerald-500/10 text-emerald-400",
  },
  {
    title: "Real Projects",
    description: "Build portfolio-worthy projects in AI, Data Science, Cloud, and Full-Stack Development.",
    icon: Award,
    accent: "bg-sky-500/10 text-sky-400",
  },
  {
    title: "Enhanced Technical Culture",
    description: "Colleges benefit from enhanced technical culture and future-ready student development.",
    icon: Users,
    accent: "bg-violet-500/10 text-violet-400",
  },
  {
    title: "Industry Preparation",
    description: "Comprehensive training covering the most in-demand areas of modern technology.",
    icon: ShieldCheck,
    accent: "bg-yellow-400/10 text-amber-400",
  },
]

const categories = [
  {
    title: "Generative AI",
    subtitle: "Master LLMs, RAG systems, AI agents, and prompt engineering",
    icon: Sparkles,
    color: "border-cyan-400/30 bg-cyan-500/10",
  },
  {
    title: "Machine Learning",
    subtitle: "Build neural networks, CNNs, LSTMs, and GANs from scratch",
    icon: Layers,
    color: "border-sky-400/30 bg-sky-500/10",
  },
  {
    title: "Power BI & Analytics",
    subtitle: "Create stunning dashboards and business intelligence reports",
    icon: HardDrive,
    color: "border-lime-400/30 bg-lime-500/10",
  },
  {
    title: "SQL & Databases",
    subtitle: "Master database design, complex queries, and optimization",
    icon: Database,
    color: "border-orange-400/30 bg-orange-500/10",
  },
  {
    title: "Computer Vision",
    subtitle: "Build image recognition and object detection systems",
    icon: "EyeIcon",
    color: "border-fuchsia-400/30 bg-fuchsia-500/10",
  },
  {
    title: "AWS Cloud",
    subtitle: "Deploy scalable applications with cloud services",
    icon: Cloud,
    color: "border-slate-400/30 bg-slate-500/10",
  },
]

const curriculumItems = [
  { title: "Gen AI", days: "6-Day", label: "Gen AI" },
  { title: "ML", days: "6-Day", label: "ML" },
  { title: "DL", days: "5-Day", label: "DL" },
  { title: "NLP", days: "5-Day", label: "NLP" },
  { title: "Power BI", days: "4-Day", label: "Power BI" },
  { title: "SQL", days: "4-Day", label: "SQL" },
  { title: "CV", days: "5-Day", label: "CV" },
  { title: "Big Data", days: "5-Day", label: "Big Data" },
  { title: "AWS", days: "5-Day", label: "AWS" },
  { title: "Python FS", days: "6-Day", label: "Python FS" },
  { title: "Java FS", days: "6-Day", label: "Java FS" },
]

const packages = [
  {
    title: "2-Day Workshop",
    price: "₹150",
    label: "per student",
    items: [
      "Core fundamentals & concepts",
      "Hands-on implementation",
      "Mini Project Development",
      "Doubt Clarification Sessions",
      "Digital Certificates",
      "Study Materials & Code",
    ],
    accent: "bg-orange-500 text-white",
    border: "border-orange-500/20",
  },
  {
    title: "3-4 Day Workshop",
    price: "₹300",
    label: "per student",
    featured: true,
    badge: "Most Popular",
    items: [
      "Everything in 2-Day Workshop",
      "Advanced concepts & techniques",
      "Multiple hands-on projects",
      "Industry best practices",
      "End-to-end project completion",
      "Extended mentorship support",
    ],
    accent: "bg-emerald-500 text-white",
    border: "border-emerald-500/20",
  },
  {
    title: "5-6 Day Bootcamp",
    price: "₹500",
    label: "per student",
    items: [
      "Everything in 2-4 Day Workshop",
      "Deep-dive into advanced topics",
      "Complete industry workflow",
      "Final project with evaluation",
      "Internship guidance & placement prep",
      "Extended post-workshop support",
    ],
    accent: "bg-rose-500 text-white",
    border: "border-rose-500/20",
  },
]

const certificateFeatures = [
  "Industry Recognized",
  "Verified & Authentic",
  "Skill Endorsement",
]

const screeningSteps = [
  {
    title: "Workshop Enrollment",
    description: "Enroll and complete any Sklassics workshop or course.",
    icon: CheckCircle,
  },
  {
    title: "Skill Assessment",
    description: "Demonstrate your learning through project submissions.",
    icon: Star,
  },
  {
    title: "Screening Round",
    description: "Participate in technical screening and interview rounds.",
    icon: Zap,
  },
  {
    title: "Internship Offer",
    description: "Selected candidates receive internship opportunity.",
    icon: Award,
  },
]

const internshipBenefits = [
  "Real-world project experience",
  "Industry mentorship",
  "Certificate of Internship",
  "Letter of recommendation",
  "Potential full-time opportunities",
  "Portfolio building",
]

const studentBenefits = [
  {
    title: "Real-World Experience",
    description: "Gain hands-on exposure with industry-level workflow across AI, Data, Cloud, and Development.",
    icon: Bolt,
  },
  {
    title: "Portfolio Development",
    description: "Build impressive projects that showcase your capabilities to potential employers.",
    icon: Sparkles,
  },
  {
    title: "Competitive Advantage",
    description: "Master in-demand skills across AI/ML, Power BI, AWS, Python, SQL for the 2026 job market.",
    icon: ShieldCheck,
  },
  {
    title: "Complete Resources",
    description: "Receive all project code, documentation, and ongoing support for your learning journey.",
    icon: Users,
  },
]

function EyeIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M1 12C1 12 5 4 12 4C19 4 23 12 23 12C23 12 19 20 12 20C5 20 1 12 1 12Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 15.5C13.933 15.5 15.5 13.933 15.5 12C15.5 10.067 13.933 8.5 12 8.5C10.067 8.5 8.5 10.067 8.5 12C8.5 13.933 10.067 15.5 12 15.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 13.2C12.662 13.2 13.2 12.662 13.2 12C13.2 11.338 12.662 10.8 12 10.8C11.338 10.8 10.8 11.338 10.8 12C10.8 12.662 11.338 13.2 12 13.2Z" fill="currentColor" />
    </svg>
  )
}

export default function Workshops() {
  return (
    <div className="bg-slate-950 text-white">
      <section className="relative overflow-hidden bg-[#0e7964] pt-24 pb-20 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(132,249,163,0.22),transparent_40%)]" />
        <div className="absolute inset-x-0 bottom-0 h-72 bg-[radial-gradient(circle,rgba(16,185,129,0.18),transparent_60%)]" />
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] items-center">
            <div className="space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm uppercase tracking-[0.4em] text-white/90">
                10+ Industry-Driven Hands-On Workshops
              </span>
              <div className="space-y-6">
                <h1 className="text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
                  SKLASSICS <span className="block text-lime-300">WORKSHOPS</span>
                </h1>
                <p className="max-w-2xl text-3xl font-semibold text-white/95 sm:text-4xl">
                  AI · ML · Data · Cloud
                </p>
                <p className="max-w-2xl text-lg leading-8 text-slate-100/90 sm:text-xl">
                  From Generative AI to Machine Learning, Power BI to AWS Cloud — our comprehensive workshops bridge the gap between academic learning and industry expectations. Master Python, SQL, Computer Vision, NLP, and more!
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <a href="#workshops" className="inline-flex items-center gap-2 rounded-full bg-black/20 px-8 py-4 text-base font-semibold text-white transition hover:bg-white/10">
                  Explore All Workshops
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a href="#curriculum" className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-8 py-4 text-base font-semibold text-white transition hover:border-lime-300 hover:text-lime-300">
                  View Curriculum
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {heroStats.map((item) => (
                  <div key={item.label} className="rounded-3xl border border-white/10 bg-white/10 p-5 text-center backdrop-blur-sm">
                    <p className="text-3xl font-bold text-lime-300">{item.value}</p>
                    <p className="mt-2 text-sm uppercase tracking-[0.24em] text-slate-200">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative overflow-hidden rounded-[40px] border border-white/10 bg-white/5 p-6 shadow-[0_50px_120px_rgba(0,0,0,0.35)]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_40%)]" />
              <img
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80"
                alt="Workshop group session"
                className="h-full w-full rounded-[32px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white text-slate-950 py-20 px-6 lg:px-16">
        <div className="mx-auto max-w-7xl grid gap-12 lg:grid-cols-[0.9fr_1.1fr] items-center">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.4em] text-slate-400">Complete Technology Training</p>
            <h2 className="text-4xl font-bold sm:text-5xl">
              Master Multiple <span className="text-lime-500">Tech Domains</span>
            </h2>
            <p className="max-w-xl text-lg leading-8 text-slate-600">
              Our workshops cover the complete spectrum of modern technology — from Generative AI and Machine Learning to Power BI, SQL, Python, AWS Cloud, and beyond. Students gain real industry-level experience through practical, guided projects.
            </p>
            <p className="text-lg leading-8 text-slate-600">
              Whether you want to build AI chatbots, create data visualizations, develop cloud applications, or master programming fundamentals — we have a workshop designed for you.
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="rounded-full bg-lime-100 px-4 py-2 text-sm font-semibold text-lime-700">AI & ML</span>
              <span className="rounded-full bg-amber-100 px-4 py-2 text-sm font-semibold text-amber-700">Data Analytics</span>
              <span className="rounded-full bg-sky-100 px-4 py-2 text-sm font-semibold text-sky-700">Programming</span>
              <span className="rounded-full bg-cyan-100 px-4 py-2 text-sm font-semibold text-cyan-700">Cloud & DevOps</span>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-slate-200/80 bg-slate-50 p-6 text-center">
                <p className="text-3xl font-bold text-lime-600">10+</p>
                <p className="mt-2 text-sm text-slate-500">Workshops</p>
              </div>
              <div className="rounded-3xl border border-slate-200/80 bg-slate-50 p-6 text-center">
                <p className="text-3xl font-bold text-lime-600">50+</p>
                <p className="mt-2 text-sm text-slate-500">Projects</p>
              </div>
              <div className="rounded-3xl border border-slate-200/80 bg-slate-50 p-6 text-center">
                <p className="text-3xl font-bold text-lime-600">15+</p>
                <p className="mt-2 text-sm text-slate-500">Partnered Colleges</p>
              </div>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {strengthCards.map((card) => (
              <div key={card.title} className="rounded-3xl border border-slate-200/80 bg-slate-50 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${card.accent}`}>
                  <card.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-slate-950">{card.title}</h3>
                <p className="mt-3 text-slate-600 leading-7">{card.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="workshops" className="relative overflow-hidden bg-[#04312d] py-20 px-6 lg:px-16 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(110,231,183,0.18),transparent_40%)]" />
        <div className="relative mx-auto max-w-7xl grid gap-12 lg:grid-cols-[0.95fr_1.05fr] items-start">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.4em] text-lime-300/80">Complete Technology Training</p>
            <h2 className="text-4xl font-bold sm:text-5xl">
              The <span className="text-lime-300">Sklassics Workshops</span>
            </h2>
            <p className="max-w-xl text-lg leading-8 text-slate-200">
              Sklassics offers comprehensive, industry-focused training programs covering Power BI, Machine Learning, Deep Learning, Computer Vision, Natural Language Processing, Generative AI, SQL, Python, Java, C, and many more emerging technologies.
            </p>
            <p className="max-w-xl text-lg leading-8 text-slate-200">
              Our workshops are designed to equip students with real practical skills, hands-on project experience, and the technical confidence needed to excel in academics, placements, and modern tech careers.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-center">
                <p className="text-3xl font-bold text-lime-300">10+</p>
                <p className="mt-2 text-sm text-slate-200">Topics</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-center">
                <p className="text-3xl font-bold text-lime-300">2-6</p>
                <p className="mt-2 text-sm text-slate-200">Days</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-center">
                <p className="text-3xl font-bold text-lime-300">50+</p>
                <p className="mt-2 text-sm text-slate-200">Projects</p>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            {categories.map((item) => (
              <div key={item.title} className={`rounded-3xl border ${item.color} p-5 transition hover:-translate-y-1 hover:border-white/20`}>
                <div className="flex items-center gap-4">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-white">
                    {item.icon === "EyeIcon" ? <EyeIcon className="h-5 w-5" /> : <item.icon className="h-5 w-5" />}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                    <p className="mt-2 text-sm text-slate-200">{item.subtitle}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="curriculum" className="bg-slate-950 py-20 px-6 lg:px-16">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-sm uppercase tracking-[0.4em] text-slate-400">Comprehensive Programs</p>
          <h2 className="mt-4 text-4xl font-bold text-white sm:text-5xl">
            Workshop <span className="text-lime-400">Curriculum</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-400">
            Select a workshop to explore the complete day-by-day curriculum and hands-on projects.
          </p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {curriculumItems.map((item) => (
            <div key={item.title} className="rounded-3xl border border-white/10 bg-[#082122] p-6 transition hover:-translate-y-1 hover:border-lime-300/30">
              <div className="flex items-center justify-between gap-4">
                <span className="rounded-2xl bg-lime-500/10 px-3 py-2 text-sm font-semibold text-lime-300">{item.label}</span>
                <span className="text-sm text-slate-400">{item.days}</span>
              </div>
              <h3 className="mt-6 text-2xl font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-slate-400">Hands-on learning track for students and working professionals.</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#011918] py-20 px-6 lg:px-16">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-sm uppercase tracking-[0.4em] text-lime-400/80">Flexible Options</p>
          <h2 className="mt-4 text-4xl font-bold text-white sm:text-5xl">
            Workshop <span className="text-lime-400">Packages</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-400">
            Choose the perfect program duration for any workshop topic. All packages apply to AI, ML, Data Analytics, Cloud, and more!
          </p>
        </div>
        <div className="mt-12 grid gap-6 xl:grid-cols-3">
          {packages.map((pkg) => (
            <div key={pkg.title} className={`relative overflow-hidden rounded-[32px] border ${pkg.border} ${pkg.featured ? "bg-gradient-to-br from-lime-500/20 to-slate-900/30" : "bg-[#071b20]"} p-8`}>
              {pkg.featured && (
                <div className="absolute right-6 top-6 rounded-full bg-lime-500 px-4 py-2 text-sm font-semibold text-slate-950">{pkg.badge}</div>
              )}
              <div className="mb-6 flex items-center gap-3">
                <div className={`inline-flex h-12 w-12 items-center justify-center rounded-3xl ${pkg.accent}`}>
                  <Star className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.36em] text-slate-300">{pkg.title}</p>
                </div>
              </div>
              <div className="mb-8">
                <p className="text-5xl font-bold text-white">{pkg.price}</p>
                <p className="mt-2 text-sm uppercase text-slate-400">{pkg.label}</p>
              </div>
              <ul className="space-y-3 text-slate-300">
                {pkg.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle className="mt-1 h-5 w-5 text-lime-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <button className="mt-10 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white/10 px-6 py-4 text-base font-semibold text-white transition hover:bg-white/20">
                Choose Package
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-950 py-20 px-6 lg:px-16">
        <div className="mx-auto max-w-7xl grid gap-12 lg:grid-cols-[0.85fr_1.15fr] items-center">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.4em] text-lime-400/80">Official Recognition</p>
            <h2 className="text-4xl font-bold text-white sm:text-5xl">
              Earn Your <span className="text-lime-400">Certificate</span>
            </h2>
            <p className="max-w-xl text-lg leading-8 text-slate-400">
              Upon successful completion of any workshop, receive an official certificate from Sklassics Technologies Private Limited — recognized by industry partners and valuable for your career portfolio.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {certificateFeatures.map((feature) => (
                <div key={feature} className="rounded-3xl border border-white/10 bg-[#07111f] p-6">
                  <p className="text-sm uppercase tracking-[0.32em] text-lime-300">{feature}</p>
                  <p className="mt-3 text-slate-400">Each certificate includes verification ID and validation for skills learned during our programs.</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[32px] border border-white/10 bg-[#041e25] p-8 shadow-[0_40px_120px_rgba(0,0,0,0.35)]">
            <div className="overflow-hidden rounded-3xl border border-slate-700 bg-slate-950 p-6">
              <div className="mb-6 flex items-center justify-between text-slate-300">
                <span className="text-sm uppercase tracking-[0.32em]">Certificate of Completion</span>
                <span className="rounded-2xl bg-lime-500/10 px-3 py-1 text-xs font-semibold text-lime-300">Verified</span>
              </div>
              <div className="h-[220px] rounded-3xl bg-[linear-gradient(180deg,#0f172a_0%,#020617_100%)] p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Sklassics Technologies Pvt Ltd</p>
                    <p className="mt-4 text-2xl font-semibold">[Your Name]</p>
                  </div>
                  <div className="rounded-3xl bg-lime-500/10 px-4 py-2 text-sm text-lime-300">Workshop Name</div>
                </div>
                <div className="mt-10 space-y-3 text-sm text-slate-400">
                  <p>Student name and workshop details</p>
                  <p>Duration and completion date</p>
                  <p>Unique certificate ID for verification</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#051617] py-20 px-6 lg:px-16 text-white">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-sm uppercase tracking-[0.4em] text-lime-400/80">Exclusive Opportunity</p>
          <h2 className="mt-4 text-4xl font-bold sm:text-5xl">
            Internship <span className="text-lime-400">Opportunities</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-400">
            Students who enroll in our courses and workshops get an exclusive opportunity to apply for internships at Sklassics Technologies based on screening rounds. Kickstart your career with real industry experience!
          </p>
        </div>
        <div className="mt-14 grid gap-6 lg:grid-cols-4">
          {screeningSteps.map((item, index) => (
            <div key={item.title} className="rounded-3xl border border-white/10 bg-[#071b20] p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-lime-500 text-slate-950">
                <item.icon className="h-5 w-5" />
              </div>
              <p className="mt-5 text-xs uppercase tracking-[0.3em] text-lime-300">Step {index + 1}</p>
              <h3 className="mt-4 text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-slate-400 leading-7">{item.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] items-start">
          <div className="rounded-3xl border border-white/10 bg-[#071b20] p-8">
            <h3 className="text-3xl font-semibold text-white">Internship Benefits</h3>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {internshipBenefits.map((item) => (
                <div key={item} className="flex items-start gap-3 rounded-3xl border border-white/10 bg-[#0d2325] p-5">
                  <div className="mt-1 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-lime-500 text-slate-950">
                    <CheckCircle className="h-5 w-5" />
                  </div>
                  <p className="text-slate-300">{item}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-[#0b2627] p-8">
            <p className="text-sm uppercase tracking-[0.35em] text-lime-300/80">Launch Your Career</p>
            <h3 className="mt-4 text-3xl font-semibold text-white">With Sklassics Internship Program</h3>
            <p className="mt-5 text-slate-400 leading-8">
              Our internship program provides hands-on experience working on real client projects, guided by industry experts. Top performers may receive full-time job offers upon completion.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5 text-center">
                <p className="text-3xl font-bold text-lime-300">50+</p>
                <p className="mt-2 text-sm text-slate-400">Interns Placed</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5 text-center">
                <p className="text-3xl font-bold text-lime-300">3-6</p>
                <p className="mt-2 text-sm text-slate-400">Months Duration</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5 text-center">
                <p className="text-3xl font-bold text-lime-300">90%</p>
                <p className="mt-2 text-sm text-slate-400">Conversion Rate</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white text-slate-950 py-20 px-6 lg:px-16">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-sm uppercase tracking-[0.4em] text-slate-400">Why Choose Us</p>
          <h2 className="mt-4 text-4xl font-bold sm:text-5xl">
            Benefits for <span className="text-lime-500">Students & Colleges</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-600">
            Transform academic journeys into industry-ready expertise with our comprehensive workshop programs across multiple technology domains.
          </p>
        </div>
        <div className="mt-14 grid gap-6 lg:grid-cols-4">
          {studentBenefits.map((item) => (
            <div key={item.title} className="rounded-3xl border border-slate-200/80 bg-slate-50 p-8 text-left shadow-sm transition hover:-translate-y-1">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-lime-100 text-lime-600">
                <item.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-slate-950">{item.title}</h3>
              <p className="mt-3 text-slate-600 leading-7">{item.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-14 grid gap-4 sm:grid-cols-4">
          <div className="rounded-3xl bg-[#0f172a] p-6 text-center text-slate-100">
            <p className="text-lg font-semibold">Expert Mentors</p>
            <p className="mt-3 text-sm text-slate-400">Learn from industry professionals</p>
          </div>
          <div className="rounded-3xl bg-[#0f172a] p-6 text-center text-slate-100">
            <p className="text-lg font-semibold">Fast-Track Learning</p>
            <p className="mt-3 text-sm text-slate-400">Intensive, focused programs</p>
          </div>
          <div className="rounded-3xl bg-[#0f172a] p-6 text-center text-slate-100">
            <p className="text-lg font-semibold">Industry Relevant</p>
            <p className="mt-3 text-sm text-slate-400">Curriculum aligned with job market</p>
          </div>
          <div className="rounded-3xl bg-[#0f172a] p-6 text-center text-slate-100">
            <p className="text-lg font-semibold">Certification</p>
            <p className="mt-3 text-sm text-slate-400">Recognized digital certificates</p>
          </div>
        </div>
      </section>
    </div>
  )
}
