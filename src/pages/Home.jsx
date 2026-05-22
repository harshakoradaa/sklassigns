import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Briefcase, FileText, Heart, LayoutGrid, Play, Sparkles, Trophy, Users } from "lucide-react";

const cards = [
  {
    title: "EasyFindRide",
    subtitle: "Smart ride booking platform",
    description: "Book rides easily with a simple, user-friendly platform designed for smooth travel, quick access, and convenient mobility.",
    label: "Ride Booking",
    link: "/easyfindride",
    linkText: "Visit Platform",
    icon: Play,
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Sklassics Quiz",
    subtitle: "Online quiz and learning platform",
    description: "Practice, test your knowledge, and improve your skills with interactive quizzes built for students and learners.",
    label: "Quiz Platform",
    link: "/aiprojects",
    linkText: "Visit Platform",
    icon: FileText,
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "AI Projects",
    subtitle: "AI intelligence & ML solutions",
    description: "Chatbots, face recognition, voice assistants, deep learning, NLP, computer vision — cutting-edge AI/ML projects and demos.",
    label: "AI Projects",
    link: "/aiprojects",
    linkText: "Explore Designs",
    icon: Trophy,
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981d?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Our Works",
    subtitle: "Real-world projects & applications",
    description: "Hotel booking, e-commerce, food delivery, real estate, fitness apps — full-stack projects we've built and delivered.",
    label: "3k+ Projects",
    link: "/ourworks",
    linkText: "Explore Designs",
    icon: Briefcase,
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Website Designs",
    subtitle: "Business & industry-specific websites",
    description: "Restaurant, SaaS, healthcare, law firm, gym, travel — premium website designs crafted for every industry.",
    label: "Web Designs",
    link: "/webdesigns",
    linkText: "Explore Designs",
    icon: LayoutGrid,
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Tutor",
    subtitle: "Online tutoring platform",
    description: "Learn with guided support, tutor-led sessions, and structured educational resources through the Sklassics Tutor platform.",
    label: "Learning",
    link: "/tutor",
    linkText: "Visit Platform",
    icon: Users,
    image: "https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Workshops",
    subtitle: "Practical learning sessions",
    description: "Hands-on workshops for students and professionals to learn practical skills, modern tools, and real-world technologies.",
    label: "Workshops",
    link: "/workshops",
    linkText: "Visit Platform",
    icon: Sparkles,
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "LMS",
    subtitle: "Student learning advanced technologies",
    description: "A student learning platform for advanced technologies, structured courses, skill development, and career-focused learning.",
    label: "Courses",
    link: "/lms",
    linkText: "Explore Designs",
    icon: FileText,
    image: "https://images.unsplash.com/photo-1511974035430-5de47d3b95da?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "AI Interview",
    subtitle: "AI-powered interview platform",
    description: "Practice interviews, generate smart questions, and improve candidate readiness with an AI-powered interview experience.",
    label: "Interview",
    link: "/contact",
    linkText: "Visit Platform",
    icon: ArrowUpRight,
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Wedding Websites",
    subtitle: "Multi-faith wedding platform discovery",
    description: "Explore curated wedding platforms for Hindu, Muslim, and Christian ceremonies — venue support, vendor connections, and planning tools.",
    label: "Wedding Sites",
    link: "/wedding",
    linkText: "Explore Designs",
    icon: Heart,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Profile & Portfolio",
    subtitle: "Stunning personal & professional profiles",
    description: "Developer portfolios, designer showcases, photographer galleries, freelancer resumes — beautifully crafted profile websites.",
    label: "Profiles",
    link: "/profiles",
    linkText: "Explore Designs",
    icon: Users,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Car Rental",
    subtitle: "Reliable car rental service",
    description: "Find rental cars for local travel, outstation trips, business travel, and comfortable journeys through Hanuman Cars.",
    label: "Car Rental",
    link: "/contact",
    linkText: "Visit Platform",
    icon: Briefcase,
    image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=900&q=80",
  },
];

const services = [
  {
    title: "Custom Designs",
    description: "Every project is uniquely crafted — no templates, no shortcuts.",
  },
  {
    title: "Mobile First",
    description: "Responsive designs that look stunning on every screen size.",
  },
  {
    title: "Fast & Optimized",
    description: "Built for speed with modern tech stacks and best practices.",
  },
  {
    title: "Ongoing Support",
    description: "We provide continuous support and updates after launch.",
    featured: true,
  },
];

const stats = [
  { value: "50+", label: "Projects Delivered", emoji: "⚡" },
  { value: "30+", label: "AI Solutions", emoji: "🧠" },
  { value: "100+", label: "Happy Clients", emoji: "👥" },
  { value: "5+", label: "Years Experience", emoji: "🏆" },
];

function Home() {
  return (
    <main className="bg-[#020817] text-white">
      <section className="px-5 py-20 sm:px-8 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="inline-flex rounded-full border border-red-500/20 bg-red-500/10 px-4 py-1 text-xs uppercase tracking-[0.35em] text-red-300">
              Welcome to Sklassics
            </span>
            <h1 className="mt-6 text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
              What Are You <span className="text-red-500">Looking For?</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
              We design stunning websites for every need. Choose your category below to explore our sample designs and find your perfect match.
            </p>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {cards.map((card) => (
              <Link
                key={card.title}
                to={card.link}
                className="group relative flex flex-col overflow-hidden rounded-[24px] border border-white/10 bg-slate-950/80 shadow-[0_25px_80px_rgba(0,0,0,0.4)] transition duration-300 hover:-translate-y-1 hover:border-red-500/30 hover:shadow-[0_30px_80px_rgba(220,38,38,0.1)]"
              >
                {/* Card Image */}
                <div className="relative h-44 w-full overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#020817]" />
                  {/* Label badge */}
                  <span className="absolute top-4 right-4 rounded-full border border-white/20 bg-black/50 px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-slate-200 backdrop-blur-sm">
                    {card.label}
                  </span>
                  {/* Icon */}
                  <div className="absolute bottom-4 left-5 flex h-10 w-10 items-center justify-center rounded-full border border-red-500/30 bg-red-500/20 text-red-400 backdrop-blur-sm">
                    <card.icon className="h-5 w-5" />
                  </div>
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-5 pt-3">
                  <h2 className="text-xl font-bold text-white">{card.title}</h2>
                  <p className="mt-1 text-sm font-medium text-red-400">{card.subtitle}</p>
                  <p className="mt-3 flex-1 text-sm leading-6 text-slate-400">{card.description}</p>

                  <div className="mt-5 flex items-center justify-between">
                    <span className="flex items-center gap-2 text-sm font-semibold text-red-400 transition group-hover:text-red-300">
                      {card.linkText} <ArrowRight className="h-4 w-4" />
                    </span>
                    <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-400 transition group-hover:border-red-500/30 group-hover:bg-red-500/10 group-hover:text-red-400">
                      <ArrowUpRight className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#020817] px-5 pb-20 pt-16 sm:px-8 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="inline-flex rounded-full border border-red-500/20 bg-red-500/10 px-4 py-1 text-xs uppercase tracking-[0.35em] text-red-300">
              Why Sklassics
            </span>
            <h2 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Premium Designs, Every Category
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
              We craft pixel-perfect, high-performance websites tailored to your industry and audience.
            </p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {services.map((service) => (
              <div
                key={service.title}
                className={`rounded-[28px] border p-8 transition ${service.featured ? "border-red-500/40 bg-white/5 shadow-[0_20px_60px_rgba(217,70,70,0.12)]" : "border-white/10 bg-white/5"}`}
              >
                <p className="text-sm uppercase tracking-[0.35em] text-slate-400">{service.title}</p>
                <p className="mt-5 text-base leading-7 text-slate-300">{service.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 rounded-[32px] border border-white/10 bg-gradient-to-br from-[#111827] via-[#111827]/90 to-[#0f172a] p-10 shadow-[0_40px_80px_rgba(0,0,0,0.35)]">
            <div className="grid gap-10 xl:grid-cols-[0.8fr_1.2fr] xl:items-center">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-red-300/80">Can't Find What You Need?</p>
                <h3 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
                  We build custom websites for any industry. Get in touch and let's discuss your project.
                </h3>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-end">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-red-500 px-7 py-4 text-base font-semibold text-white transition hover:bg-red-400"
                >
                  Contact Us
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat, i) => (
              <div key={stat.label} className={`rounded-[28px] border p-8 text-center transition hover:border-red-500/30 ${i === 0 ? "border-red-500/40 bg-red-500/5" : "border-white/10 bg-white/5"}`}>
                <div className="mx-auto mb-3 text-3xl">{stat.emoji}</div>
                <p className="text-3xl font-bold text-red-400">{stat.value}</p>
                <p className="mt-3 text-sm uppercase tracking-[0.35em] text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-[32px] border border-red-500/20 bg-gradient-to-br from-[#111827] to-[#0f172a] p-8 sm:p-10">
            <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-center">
              <div>
                <p className="flex items-center gap-2 text-sm uppercase tracking-[0.35em] text-red-300/80">
                  <Sparkles className="h-4 w-4" /> Stay Updated
                </p>
                <h3 className="mt-4 text-3xl font-bold text-white">Get Exclusive Updates</h3>
                <p className="mt-3 max-w-2xl text-base leading-7 text-slate-400">
                  Subscribe for the latest projects, AI innovations and platform updates.
                </p>
              </div>
              <div>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="min-w-0 flex-1 rounded-full border border-white/10 bg-slate-950/80 px-5 py-4 text-white outline-none placeholder:text-slate-500 focus:border-red-500/30"
                  />
                  <button className="inline-flex items-center justify-center gap-2 rounded-full bg-red-500 px-7 py-4 text-base font-semibold text-white transition hover:bg-red-400">
                    Subscribe
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-3 text-xs text-slate-500">No spam. Unsubscribe anytime.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
