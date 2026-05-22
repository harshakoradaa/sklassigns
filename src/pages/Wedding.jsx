import { Link } from "react-router-dom";
import { ArrowRight, Zap, Heart, CheckCircle2, Star } from "lucide-react";

const templates = [
  { name: "Sklassics Main Design", category: "Main", image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80" },
  { name: "Golden Wedding", category: "Popular", image: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=900&q=80" },
  { name: "Royal Gold Design", category: "Premium", image: "https://images.unsplash.com/photo-1506748686214-e9df14d4d9ca?auto=format&fit=crop&w=900&q=80" },
  { name: "Crimson of Gold", category: "Classic", image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80" },
  { name: "Dark Crimson", category: "Featured", image: "https://images.unsplash.com/photo-1469933480025-d841b9eef968?auto=format&fit=crop&w=900&q=80" },
  { name: "Teal Of Gold", category: "Trending", image: "https://images.unsplash.com/photo-1511379938547-c1f69b13d835?auto=format&fit=crop&w=900&q=80" },
  { name: "Emerald Elegance", category: "Popular", image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=900&q=80" },
  { name: "Forest Green", category: "Featured", image: "https://images.unsplash.com/photo-1519221297888-86ce2b6816e7?auto=format&fit=crop&w=900&q=80" },
  { name: "Classic Green Of Gold", category: "Premium", image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80" },
];

const websiteExamples = [
  { name: "Elegant Wedding Invite", category: "Wedding", image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=500&q=80" },
  { name: "Royal Wedding Celebration", category: "Wedding", image: "https://images.unsplash.com/photo-1506748686214-e9df14d4d9ca?auto=format&fit=crop&w=500&q=80" },
  { name: "Traditional Wedding Website", category: "Wedding", image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=500&q=80" },
  { name: "Grand Wedding Experience", category: "Wedding", image: "https://images.unsplash.com/photo-1519221297888-86ce2b6816e7?auto=format&fit=crop&w=500&q=80" },
  { name: "Wedding Bliss Template", category: "Wedding", image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=500&q=80" },
  { name: "Dream Wedding Showcase", category: "Wedding", image: "https://images.unsplash.com/photo-1469933480025-d841b9eef968?auto=format&fit=crop&w=500&q=80" },
  { name: "Luxury Wedding Design", category: "Wedding", image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=500&q=80" },
  { name: "Classic Wedding Moments", category: "Wedding", image: "https://images.unsplash.com/photo-1506748686214-e9df14d4d9ca?auto=format&fit=crop&w=500&q=80" },
  { name: "Golden Wedding Invitation", category: "Wedding", image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=500&q=80" },
  { name: "Royal Ceremony Website", category: "Wedding", image: "https://images.unsplash.com/photo-1519221297888-86ce2b6816e7?auto=format&fit=crop&w=500&q=80" },
  { name: "Forever Together", category: "Wedding", image: "https://images.unsplash.com/photo-1469933480025-d841b9eef968?auto=format&fit=crop&w=500&q=80" },
  { name: "Matrimonial.com", category: "Wedding", image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=500&q=80" },
];

const platforms = [
  { name: "Hindu Weddings", icon: "🕉️", desc: "Discover stunning platforms for Hindu ceremonies and cultural heritage." },
  { name: "Muslim Weddings", icon: "☪️", desc: "Explore faith-based matrimonial and Halal-based matchmaking." },
  { name: "Christian Weddings", icon: "✝️", desc: "Elegant Christian dating platform with faith-based relationships and management." },
];

const services = [
  "Matchmaking", "Venue Discovery", "Vendors", "Invitations", "Decor", "Planning Tools", "Consultation", "Photography", "Catering"
];

const benefits = [
  "Access thousands of verified vendors and venues in one place",
  "Compare services, prices, and reviews side by side",
  "Save time with organized planning tools and checklists",
  "Connect with community-specific resources for your traditions",
  "Get expert guidance from professionals who understand your needs"
];

const testimonials = [
  {
    name: "Priya & Arjun Sharma",
    role: "Wedding Planners",
    rating: 5,
    quote: "Sklassics wedding connect helped us discover the perfect platform for our dream wedding. The process was seamless, the support excellent!"
  },
  {
    name: "Neha & Siddharth Dixit",
    role: "Couple, 2023",
    rating: 5,
    quote: "We found everything online through one platform. The resources and vendors here made planning incredibly simple and stress-free!"
  },
  {
    name: "Meera Patel",
    role: "Wedding Planner",
    rating: 5,
    quote: "The Worlds section connected us with incredible vendors for our church wedding. Highly recommended to anyone planning their big day!"
  },
  {
    name: "Neigh Patel",
    role: "Wedding Planner",
    rating: 5,
    quote: "It is a wedding connect. I readily recommend Sklassics to my clients. A one-stop solution for all wedding discovery and management needs!"
  }
];

const process = [
  { step: 1, title: "Browse Categories", desc: "Explore wedding platforms organized by faith and service type." },
  { step: 2, title: "Compare Platforms", desc: "Review details, ratings, and offerings of each platform." },
  { step: 3, title: "Contact or Visit", desc: "Reach out directly or visit the platform website instantly." },
  { step: 4, title: "Start Planning", desc: "Begin your dream wedding collaboration with confidence." }
];

const otherWorks = [
  "Venue Support", "Invitation Design", "Décor Planning", "Photography Support", "Event Planning", "Honeymoon Guidance"
];

const stats = [
  { value: "50+", label: "Projects Delivered" },
  { value: "30+", label: "AI Solutions" },
  { value: "100+", label: "Happy Clients" },
  { value: "5+", label: "Years Experience" }
];

function Wedding() {
  return (
    <main className="bg-[#020817] text-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden px-5 py-24 sm:px-8 lg:px-16">
        <div className="mx-auto max-w-7xl grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div className="space-y-6">
            <span className="inline-flex rounded-full border border-red-500/20 bg-red-500/10 px-4 py-1 text-xs uppercase tracking-[0.35em] text-red-300">
              Your Wedding Journey Starts Here
            </span>
            <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              Find the <span className="text-red-500">Elegant</span> Wedding Platform
            </h1>
            <p className="max-w-xl text-lg leading-8 text-slate-400">
              Helping you discover the best wedding platforms and support services in one place.
            </p>
            <div className="flex flex-wrap gap-3 pt-4">
              {["Verified Platforms", "Multi-Faith", "24/7 Support"].map((tag) => (
                <span key={tag} className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-slate-300">
                  ✓ {tag}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-red-500 px-7 py-4 text-base font-semibold text-white transition hover:bg-red-400">
                Explore Websites
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-4 text-base font-semibold text-white transition hover:border-red-500">
                Contact Us
              </button>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[24px] overflow-hidden border border-white/10 shadow-lg">
              <img src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=500&q=80" alt="Wedding" className="h-full w-full object-cover" />
            </div>
            <div className="flex flex-col gap-4">
              <div className="rounded-[24px] overflow-hidden border border-white/10 shadow-lg">
                <img src="https://images.unsplash.com/photo-1506748686214-e9df14d4d9ca?auto=format&fit=crop&w=400&q=80" alt="Wedding decor" className="h-full w-full object-cover" />
              </div>
              <div className="rounded-[24px] overflow-hidden border border-white/10 shadow-lg">
                <img src="https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=400&q=80" alt="Wedding celebration" className="h-full w-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customize Your Design */}
      <section className="border-t border-white/10 px-5 py-24 sm:px-8 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="inline-flex rounded-full border border-red-500/20 bg-red-500/10 px-4 py-1 text-xs uppercase tracking-[0.35em] text-red-300">
              Designs
            </span>
            <h2 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">Customize Your Design</h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-400">
              Pick a premium wedding website template and make it yours — personalized to reflect your love story.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {templates.map((template) => (
              <div key={template.name} className="group overflow-hidden rounded-[24px] border border-white/10 bg-white/5 shadow-lg transition hover:-translate-y-1">
                <div className="relative h-48 overflow-hidden bg-slate-950">
                  <img src={template.image} alt={template.name} className="h-full w-full object-cover transition group-hover:scale-110" />
                  <span className="absolute top-4 right-4 rounded-full border border-red-500/30 bg-red-500/20 px-3 py-1 text-xs uppercase text-red-300">
                    {template.category}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-white">{template.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services & Features */}
      <section className="border-t border-white/10 px-5 py-20 sm:px-8 lg:px-16 bg-[#07131f]">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Platforms", desc: "Browse curated wedding platforms by faith and service type." },
              { title: "Services", desc: "Discover vendors, photography, and venue-building services." },
              { title: "Consultation", desc: "Get expert guidance tailored to your cultural traditions." },
              { title: "Support", desc: "We provide continuous support to help you every step of the way." }
            ].map((item) => (
              <div key={item.title} className="rounded-[24px] border border-white/10 bg-white/5 p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-500/10 text-red-400">
                  <Zap className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who This Platform Is For */}
      <section className="border-t border-white/10 px-5 py-20 sm:px-8 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="inline-flex rounded-full border border-red-500/20 bg-red-500/10 px-4 py-1 text-xs uppercase tracking-[0.35em] text-red-300">
              For You
            </span>
            <h2 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">Who This Platform Is For</h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-400">
              Whether you're a bride, groom, family member, or wedding planner — we've got you covered.
            </p>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-3">
            {["Brides", "Grooms", "Families", "Wedding Planners", "Event Coordinators"].map((tag) => (
              <button key={tag} className="rounded-full border border-white/20 bg-white/10 px-6 py-2 text-sm font-semibold text-slate-300 transition hover:border-red-500 hover:text-red-400">
                {tag}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Multi-faith Support */}
      <section className="border-t border-white/10 px-5 py-20 sm:px-8 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h3 className="text-2xl font-semibold text-white">Multi-faith wedding support made simple</h3>
            <p className="mx-auto mt-4 max-w-2xl text-slate-400">
              We respectfully serve Hindu, Muslim, Christian, interfaith, and all wedding traditions with personalized resources and services.
            </p>
          </div>
        </div>
      </section>

      {/* Community Wedding Platforms */}
      <section className="border-t border-white/10 px-5 py-20 sm:px-8 lg:px-16 bg-[#07131f]">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="inline-flex rounded-full border border-red-500/20 bg-red-500/10 px-4 py-1 text-xs uppercase tracking-[0.35em] text-red-300">
              Discover
            </span>
            <h2 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">Community Wedding Platforms</h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-400">
              Respectfully preserving curated wedding platforms across Hindu, Muslim, and Christian communities.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {platforms.map((platform) => (
              <div key={platform.name} className="rounded-[24px] border border-white/10 bg-white/5 p-8 text-center">
                <div className="text-4xl">{platform.icon}</div>
                <h3 className="mt-4 text-xl font-semibold text-white">{platform.name}</h3>
                <p className="mt-3 text-sm text-slate-400">{platform.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex justify-center gap-3 flex-wrap">
            {["All", "Hindu", "Muslim", "Christian"].map((tag) => (
              <button key={tag} className={`rounded-full px-5 py-2 text-sm font-semibold transition ${tag === "All" ? "border border-red-500 bg-red-500/20 text-red-300" : "border border-white/20 bg-white/10 text-slate-300 hover:border-red-500"}`}>
                {tag}
              </button>
            ))}
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {websiteExamples.slice(0, 6).map((example) => (
              <div key={example.name} className="group rounded-[24px] overflow-hidden border border-white/10 bg-slate-950 shadow-lg transition hover:-translate-y-1">
                <div className="relative h-56 overflow-hidden bg-slate-900">
                  <img src={example.image} alt={example.name} className="h-full w-full object-cover transition group-hover:scale-110" />
                  <span className="absolute bottom-4 left-4 rounded-full bg-black/60 px-3 py-1 text-xs uppercase text-slate-200">
                    {example.category}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-white">{example.name}</h3>
                  <button type="button" className="mt-4 inline-flex items-center text-sm text-red-400 transition hover:text-red-300">
                    Visit Website
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {websiteExamples.slice(6).map((example) => (
              <div key={example.name} className="group rounded-[24px] overflow-hidden border border-white/10 bg-slate-950 shadow-lg transition hover:-translate-y-1">
                <div className="relative h-56 overflow-hidden bg-slate-900">
                  <img src={example.image} alt={example.name} className="h-full w-full object-cover transition group-hover:scale-110" />
                  <span className="absolute bottom-4 left-4 rounded-full bg-black/60 px-3 py-1 text-xs uppercase text-slate-200">
                    {example.category}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-white">{example.name}</h3>
                  <button type="button" className="mt-4 inline-flex items-center text-sm text-red-400 transition hover:text-red-300">
                    Visit Website
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Available */}
      <section className="border-t border-white/10 px-5 py-20 sm:px-8 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="inline-flex rounded-full border border-red-500/20 bg-red-500/10 px-4 py-1 text-xs uppercase tracking-[0.35em] text-red-300">
              Services
            </span>
            <h2 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">Services Available Through These Platforms</h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-400">
              From matchmaking to venue discovery — these wedding platforms offer a comprehensive range of services.
            </p>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-3">
            {services.map((service) => (
              <span key={service} className="rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm text-slate-300">
                {service}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="border-t border-white/10 px-5 py-20 sm:px-8 lg:px-16 bg-[#07131f]">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="inline-flex rounded-full border border-red-500/20 bg-red-500/10 px-4 py-1 text-xs uppercase tracking-[0.35em] text-red-300">
              Benefits
            </span>
            <h2 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">Why Choose Our Wedding Discovery Platform</h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-400">
              We make finding the right wedding resources effortless and trustworthy.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Verified Platforms", desc: "Every platform is reviewed and verified for authenticity and quality." },
              { title: "Easy Discovery", desc: "Effortlessly browse and compare wedding platforms with real-time reviews." },
              { title: "Multi-Faith Coverage", desc: "Respectfully serving Hindu, Muslim, and Christian wedding communities." },
              { title: "Premium Guidance", desc: "Expert consultation to help you choose the right platform and services." },
              { title: "Fast Contact", desc: "Reach out to any platform or service with just one click from our website." },
              { title: "Trusted Experience", desc: "Thousands of happy couples have started their journey through our platform." }
            ].map((item) => (
              <div key={item.title} className="rounded-[24px] border border-white/10 bg-white/5 p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-500/10 text-red-400">
                  <Heart className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="border-t border-white/10 px-5 py-20 sm:px-8 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="inline-flex rounded-full border border-red-500/20 bg-red-500/10 px-4 py-1 text-xs uppercase tracking-[0.35em] text-red-300">
              Process
            </span>
            <h2 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">Our Process</h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-400">
              From discovery to celebration — here's how we help you plan your dream wedding.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {process.map((item) => (
              <div key={item.step} className="rounded-[24px] border border-white/10 bg-white/5 p-8">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-red-500 bg-red-500/20 text-xl font-bold text-red-400">
                  {item.step}
                </div>
                <h3 className="mt-6 text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Other Works */}
      <section className="border-t border-white/10 px-5 py-20 sm:px-8 lg:px-16 bg-[#07131f]">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">Other Wedding-Related Works</h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-400">
              Beyond platform discovery, we offer a range of creative wedding services.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {otherWorks.map((work) => (
              <div key={work} className="rounded-[24px] border border-red-500/20 bg-red-500/5 p-8 text-center transition hover:-translate-y-1">
                <h3 className="text-lg font-semibold text-white">{work}</h3>
                <p className="mt-3 text-sm text-slate-400">Premium wedding assistance tailored to your needs.</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <button className="inline-flex items-center gap-2 rounded-full bg-red-500 px-7 py-4 text-base font-semibold text-white transition hover:bg-red-400">
              View All Works
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-t border-white/10 px-5 py-20 sm:px-8 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="inline-flex rounded-full border border-red-500/20 bg-red-500/10 px-4 py-1 text-xs uppercase tracking-[0.35em] text-red-300">
              Reviews
            </span>
            <h2 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">What Couples Are Saying</h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-400">
              Real experiences from couples who found their perfect wedding resources through our platform.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {testimonials.map((testimonial) => (
              <div key={testimonial.name} className="rounded-[24px] border border-white/10 bg-white/5 p-8">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-sm leading-7 text-slate-300 italic">"{testimonial.quote}"</p>
                <div className="mt-6">
                  <p className="font-semibold text-white">{testimonial.name}</p>
                  <p className="text-xs text-slate-400">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="border-t border-white/10 px-5 py-20 sm:px-8 lg:px-16 bg-[#07131f]">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="inline-flex rounded-full border border-red-500/20 bg-red-500/10 px-4 py-1 text-xs uppercase tracking-[0.35em] text-red-300">
              Why
            </span>
            <h2 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">Benefits of Using Wedding Websites</h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-400">
              Wedding platforms simplify your planning journey and connect you with verified services.
            </p>
          </div>

          <div className="mt-12 space-y-4 max-w-3xl mx-auto">
            {benefits.map((benefit) => (
              <div key={benefit} className="rounded-[16px] border border-white/10 bg-white/5 p-6 flex items-start gap-4">
                <CheckCircle2 className="h-5 w-5 text-red-400 flex-shrink-0 mt-1" />
                <p className="text-slate-300">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-white/10 px-5 py-20 sm:px-8 lg:px-16">
        <div className="mx-auto max-w-7xl rounded-[32px] border border-white/10 bg-gradient-to-br from-[#111827] via-[#111827]/90 to-[#0f172a] p-10 shadow-[0_40px_80px_rgba(0,0,0,0.35)]">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="inline-flex rounded-full border border-red-500/20 bg-red-500/10 px-4 py-1 text-xs uppercase tracking-[0.35em] text-red-300">
                Connect
              </span>
              <h2 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
                Start Your Dream Wedding Journey Today
              </h2>
              <p className="mt-6 max-w-xl text-slate-400">
                Whether you're exploring platforms or need personalized consulting, we're here to help every step of the way.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-end">
              <button className="inline-flex items-center justify-center rounded-full bg-red-500 px-7 py-4 text-base font-semibold text-white transition hover:bg-red-400">
                Get In Touch
                <ArrowRight className="ml-2 h-4 w-4" />
              </button>
              <button className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-7 py-4 text-base font-semibold text-white transition hover:border-red-500">
                Explore Platforms
                <ArrowRight className="ml-2 h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-t border-white/10 px-5 py-16 sm:px-8 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-[24px] border border-white/10 bg-white/5 p-8 text-center">
                <p className="text-3xl font-bold text-red-400">{stat.value}</p>
                <p className="mt-3 text-sm uppercase tracking-[0.35em] text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="border-t border-white/10 px-5 py-16 sm:px-8 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 sm:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <span className="inline-flex rounded-full border border-red-500/20 bg-red-500/10 px-4 py-1 text-xs uppercase tracking-[0.35em] text-red-300">
                  Stay Updated
                </span>
                <h3 className="mt-4 text-3xl font-bold text-white">Get Exclusive Updates</h3>
                <p className="mt-3 text-slate-400">
                  Subscribe for the latest projects, innovations, and wedding platform recommendations.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="min-w-0 flex-1 rounded-full border border-white/10 bg-slate-950/80 px-5 py-4 text-white outline-none placeholder:text-slate-500"
                />
                <button className="inline-flex items-center justify-center rounded-full bg-red-500 px-7 py-4 text-base font-semibold text-white transition hover:bg-red-400">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Wedding;