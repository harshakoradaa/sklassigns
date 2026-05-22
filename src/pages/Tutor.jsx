import {
  ArrowRight,
  BookOpen,
  CheckCircle,
  Clock8,
  Globe,
  LifeBuoy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react"

const learningPaths = [
  { title: "SSC", color: "from-cyan-400 to-teal-400" },
  { title: "CBSE", color: "from-orange-400 to-orange-500" },
  { title: "ISC", color: "from-violet-400 to-fuchsia-500" },
  { title: "ICSE", color: "from-pink-400 to-rose-500" },
  { title: "IGCSE", color: "from-sky-400 to-blue-500" },
  { title: "Class XI-XII", color: "from-amber-400 to-orange-500" },
  { title: "EAMCET", color: "from-cyan-400 to-sky-500" },
  { title: "JEE MAINS", color: "from-slate-900 to-slate-900" },
]

const trainingCards = [
  {
    title: "IT Training Sessions",
    desc: "Hands-on learning • Live demos",
    image:
      "https://images.unsplash.com/photo-1542744173-05336fcc7ad4?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Technical Skill Development",
    desc: "Projects • Real-time tools",
    image:
      "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Placement Drive Highlights",
    desc: "Campus drives • Hiring support",
    image:
      "https://images.unsplash.com/photo-1554774853-b0f9f5a4a1b4?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Career Guidance & Mentorship",
    desc: "Resume • Mock interviews",
    image:
      "https://images.unsplash.com/photo-1515165562835-c0f7c0f9e7e6?q=80&w=1200&auto=format&fit=crop",
  },
]

const workshopCards = [
  {
    title: "Adithya University",
    subtitle: "Gen AI Workshop • Faculty & Students",
    image:
      "https://images.unsplash.com/photo-1519452575417-564b7fed7b07?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Gayathri Vidya Parishad College of Engineering (Autonomous) (GVP) (GVPCE)",
    subtitle: "Gen AI Workshop • Campus Session",
    image:
      "https://images.unsplash.com/photo-1546778316-26c4b1f7f688?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "CMR Technical Campus",
    subtitle: "Power BI Workshop • Hands-on Training",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781f?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Aurora's Engineering College",
    subtitle: "POWER BI Workshop • Practical Lab Session",
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Some of the Achievements",
    subtitle: "Training Program • College Seminar",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "A.V. College of Arts, Science & Commerce",
    subtitle: "PowerBI Workshop • AI Awareness Session",
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1200&auto=format&fit=crop",
  },
]

const featureCards = [
  {
    title: "Interactive Learning",
    desc: "Engage with hands-on exercises, quizzes, and real-time problem-solving sessions.",
    icon: BookOpen,
  },
  {
    title: "Flexible Scheduling",
    desc: "Learn at your own pace with 24/7 access and schedule sessions that fit your busy lifestyle.",
    icon: Clock8,
  },
  {
    title: "Personalized Attention",
    desc: "Our AI adapts to your learning style, identifying strengths and areas for improvement.",
    icon: LifeBuoy,
  },
  {
    title: "Online & Offline",
    desc: "Choose between virtual classes with interactive tools or face-to-face sessions at our centers.",
    icon: Globe,
  },
  {
    title: "AI-Powered Insights",
    desc: "Receive intelligent feedback and performance insights that help you improve quickly.",
    icon: Sparkles,
  },
  {
    title: "Goal-Oriented",
    desc: "Set clear learning objectives and track your progress with analytics and achievement badges.",
    icon: ShieldCheck,
  },
]

const testimonials = [
  {
    quote: "The AI tutoring helped me improve my math scores by 40%. The personalized approach is amazing!",
    name: "Priya Sharma",
    role: "Class 10 Student",
  },
  {
    quote: "My daughter loves the interactive lessons. She actually looks forward to studying now!",
    name: "Rahul Kumar",
    role: "Parent",
  },
  {
    quote: "The flexible scheduling helped me balance my studies with extracurricular activities perfectly.",
    name: "Ananya Patel",
    role: "Class 12 Student",
  },
  {
    quote: "Best online learning platform I have used. The AI feedback is incredibly helpful!",
    name: "Vikram Singh",
    role: "College Student",
  },
  {
    quote: "Finally found a platform that fits my busy schedule. Highly recommend for lifelong learners!",
    name: "Meera Reddy",
    role: "Working Professional",
  },
  {
    quote: "The games and quizzes make learning so much fun. I actually enjoy my homework now!",
    name: "Arjun Nair",
    role: "Class 8 Student",
  },
]

function QuoteIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M7.5 7.5H11V12.5H7.5V18H3.5V12.5H7.5V7.5ZM20.5 7.5H24V12.5H20.5V18H16.5V12.5H20.5V7.5Z" fill="currentColor" />
    </svg>
  )
}

export default function Tutor() {
  return (
    <div className="bg-[#020817] text-white">
      <section className="px-6 py-20 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-3 rounded-full border border-cyan-400/10 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-300">
              <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
              Smart Tutoring Built for Real Results
            </div>
            <div>
              <h1 className="text-5xl font-semibold leading-tight text-white sm:text-6xl lg:text-7xl">
                Smart Tutoring
                <span className="block text-cyan-400">Built for Real Results</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-400 sm:text-xl">
                At Sklassics, we combine expert tutors with AI-powered insights to help students learn faster, understand deeper, and perform better in every subject.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <button className="rounded-full bg-cyan-500 px-8 py-4 text-base font-semibold text-slate-950 transition hover:bg-cyan-400" type="button">
                Contact Us
              </button>
              <button className="rounded-full border border-white/10 bg-white/5 px-8 py-4 text-base font-semibold text-white transition hover:border-cyan-400/40 hover:bg-white/10" type="button">
                Explore Programs
              </button>
            </div>
            <div className="grid max-w-sm grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-3xl font-semibold text-cyan-400">50K+</p>
                <p className="mt-2 text-sm text-slate-400">Students</p>
              </div>
              <div>
                <p className="text-3xl font-semibold text-cyan-400">500+</p>
                <p className="mt-2 text-sm text-slate-400">Courses</p>
              </div>
              <div>
                <p className="text-3xl font-semibold text-cyan-400">4.9★</p>
                <p className="mt-2 text-sm text-slate-400">Rating</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="rounded-[36px] border border-white/10 bg-gradient-to-br from-[#09303f] via-[#0d1d2d] to-[#070b14] p-2 shadow-[0_40px_90px_rgba(0,0,0,0.45)]">
              <div className="overflow-hidden rounded-[32px] bg-slate-950">
                <img
                  src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop"
                  alt="Students learning online"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="absolute right-6 top-6 rounded-3xl border border-white/10 bg-[#0c2a36]/90 p-4 shadow-lg backdrop-blur">
              <p className="text-sm uppercase tracking-[0.32em] text-cyan-400">4.9/5</p>
              <p className="mt-2 text-base font-semibold text-white">Student Rating</p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 lg:px-16 bg-[#071b25]">
        <div className="mx-auto max-w-7xl text-center">
          <div className="mb-4 inline-flex rounded-full border border-cyan-400/20 bg-cyan-500/10 px-4 py-2 text-sm uppercase tracking-[0.32em] text-cyan-300">
            Our Programs
          </div>
          <h2 className="text-4xl font-semibold text-white sm:text-5xl">
            Choose Your <span className="text-cyan-400">Learning Path</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-400">
            Explore our curriculum designed for different boards and competitive exams.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {learningPaths.map((item) => (
              <div key={item.title} className="group relative overflow-hidden rounded-3xl bg-white p-6 text-slate-950 shadow-lg transition hover:-translate-y-1">
                <div className={`absolute -right-4 top-4 h-16 w-16 rounded-bl-3xl bg-gradient-to-br ${item.color}`} />
                <div className="relative text-left">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-semibold">{item.title}</h3>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-white">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="relative">
            <div className="overflow-hidden rounded-[40px] border border-white/10 bg-[#08111d] shadow-[0_40px_90px_rgba(0,0,0,0.35)]">
              <img
                src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1200&auto=format&fit=crop"
                alt="Students working on laptop"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 left-6 rounded-3xl bg-[#081a27] px-5 py-4 shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
              <p className="text-sm uppercase tracking-[0.32em] text-cyan-400">Student Rating</p>
              <p className="mt-3 text-2xl font-semibold text-white">4.9 / 5</p>
            </div>
          </div>

          <div className="space-y-8">
            <div className="inline-flex items-center gap-3 text-sm uppercase tracking-[0.32em] text-cyan-400">
              <span className="block h-1.5 w-10 rounded-full bg-cyan-400" />
              About Sklassics
            </div>
            <div>
              <h2 className="text-4xl font-semibold leading-tight text-white sm:text-5xl">
                India’s Premier <span className="text-cyan-400">AI-Powered</span> Education Platform
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-400">
                We are revolutionizing education with personalized AI learning experiences. Our platform adapts to each students unique learning style, pace, and goals to deliver exceptional results.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-[#07111f] p-6">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-300">
                  <Sparkles className="h-6 w-6" />
                </div>
                <p className="text-lg font-semibold text-white">Expert AI Trainers</p>
                <p className="mt-2 text-slate-400">Certified curriculum tailored to every student.</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-[#07111f] p-6">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-300">
                  <BookOpen className="h-6 w-6" />
                </div>
                <p className="text-lg font-semibold text-white">Certified Curriculum</p>
                <p className="mt-2 text-slate-400">Designed for boards, competitive exams, and career readiness.</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-[#07111f] p-6">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-300">
                  <MessageCircle className="h-6 w-6" />
                </div>
                <p className="text-lg font-semibold text-white">Interactive Learning</p>
                <p className="mt-2 text-slate-400">Live doubt clearing and practice sessions for faster retention.</p>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-4">
              <div className="rounded-3xl border border-white/10 bg-[#081b25] p-6 text-center">
                <p className="text-3xl font-semibold text-cyan-400">15+</p>
                <p className="mt-2 text-sm text-slate-400">Years Experience</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-[#081b25] p-6 text-center">
                <p className="text-3xl font-semibold text-cyan-400">50K+</p>
                <p className="mt-2 text-sm text-slate-400">Happy Students</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-[#081b25] p-6 text-center">
                <p className="text-3xl font-semibold text-cyan-400">98%</p>
                <p className="mt-2 text-sm text-slate-400">Success Rate</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-[#081b25] p-6 text-center">
                <p className="text-3xl font-semibold text-cyan-400">24/7</p>
                <p className="mt-2 text-sm text-slate-400">AI Support</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 lg:px-16 bg-[#021621]">
        <div className="mx-auto max-w-7xl text-center">
          <p className="mb-4 inline-flex rounded-full border border-cyan-400/20 bg-cyan-500/10 px-4 py-2 text-sm uppercase tracking-[0.32em] text-cyan-300">
            Training & Career Support
          </p>
          <h2 className="text-4xl font-semibold text-white sm:text-5xl">
            IT Training & Placements
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-400">
            A glimpse of our IT training programs and placement activities — from hands-on technical sessions and project mentoring to placement drives, mock interviews, and career guidance.
          </p>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {trainingCards.slice(0, 2).map((card) => (
            <div key={card.title} className="group overflow-hidden rounded-3xl border border-white/10 bg-[#071c27] shadow-[0_30px_80px_rgba(0,0,0,0.4)] transition hover:-translate-y-1">
              <img src={card.image} alt={card.title} className="h-96 w-full object-cover" />
              <div className="p-8">
                <p className="text-sm uppercase tracking-[0.32em] text-cyan-400">Sklassics • Training</p>
                <h3 className="mt-4 text-2xl font-semibold text-white">{card.title}</h3>
                <p className="mt-3 text-slate-400">{card.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {trainingCards.slice(2).map((card) => (
            <div key={card.title} className="group overflow-hidden rounded-3xl border border-white/10 bg-[#071c27] shadow-[0_30px_80px_rgba(0,0,0,0.4)] transition hover:-translate-y-1">
              <img src={card.image} alt={card.title} className="h-72 w-full object-cover" />
              <div className="p-6">
                <p className="text-sm uppercase tracking-[0.32em] text-cyan-400">Sklassics • Training</p>
                <h3 className="mt-4 text-2xl font-semibold text-white">{card.title}</h3>
                <p className="mt-3 text-slate-400">{card.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-24 lg:px-16">
        <div className="mx-auto max-w-7xl text-center">
          <p className="mb-4 inline-flex rounded-full border border-cyan-400/20 bg-cyan-500/10 px-4 py-2 text-sm uppercase tracking-[0.32em] text-cyan-300">
            Our Journey
          </p>
          <h2 className="text-4xl font-semibold text-white sm:text-5xl">
            Workshops Conducted Across Different Colleges
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-400">
            We proudly showcase our successful workshops conducted at various colleges, engaging students and faculty through interactive sessions, hands-on learning, and real-world skill development in technologies like Power BI, Gen AI, Machine Learning, and Data Science.
          </p>
        </div>
        <div className="mt-12 grid gap-6 xl:grid-cols-3">
          {workshopCards.slice(0, 3).map((card) => (
            <div key={card.title} className="overflow-hidden rounded-3xl border border-white/10 bg-[#07111f] shadow-[0_30px_80px_rgba(0,0,0,0.25)]">
              <img src={card.image} alt={card.title} className="h-72 w-full object-cover" />
              <div className="p-6">
                <p className="text-sm uppercase tracking-[0.32em] text-cyan-400">Sklassics • Workshop</p>
                <h3 className="mt-4 text-2xl font-semibold text-white">{card.title}</h3>
                <p className="mt-3 text-slate-400">{card.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 grid gap-6 xl:grid-cols-3">
          {workshopCards.slice(3).map((card) => (
            <div key={card.title} className="overflow-hidden rounded-3xl border border-white/10 bg-[#07111f] shadow-[0_30px_80px_rgba(0,0,0,0.25)]">
              <img src={card.image} alt={card.title} className="h-64 w-full object-cover" />
              <div className="p-6">
                <p className="text-sm uppercase tracking-[0.32em] text-cyan-400">Sklassics • Workshop</p>
                <h3 className="mt-4 text-2xl font-semibold text-white">{card.title}</h3>
                <p className="mt-3 text-slate-400">{card.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden px-6 py-24 bg-[#020b14] lg:px-16">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(14,224,248,0.18),transparent_34%)]" />
        <div className="relative mx-auto max-w-7xl">
          <div className="text-center">
            <p className="mb-4 inline-flex rounded-full border border-cyan-400/20 bg-cyan-500/10 px-4 py-2 text-sm uppercase tracking-[0.32em] text-cyan-300">
              Online Tutor Gallery
            </p>
            <h2 className="text-4xl font-semibold text-white sm:text-5xl">
              Learn Anytime with <span className="text-cyan-400">Online Tutors</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-400">
              Explore our online teaching experience — personalized sessions, expert guidance, and doubt-clearing support designed to help students learn better and score higher.
            </p>
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-[#07101f] p-6 shadow-[0_30px_80px_rgba(0,0,0,0.3)]">
              <div className="grid gap-6">
                {[
                  { title: "1:1 Online Tutoring", desc: "Personalized learning" },
                  { title: "Expert Guidance", desc: "Top tutors support" },
                ].map((item) => (
                  <div key={item.title} className="rounded-3xl border border-white/10 bg-[#081a25] p-6 transition hover:-translate-y-1">
                    <div className="mb-3 text-sm uppercase tracking-[0.32em] text-cyan-400">{item.title}</div>
                    <p className="text-slate-300">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-[#07101f] p-6 shadow-[0_30px_80px_rgba(0,0,0,0.3)]">
              <div className="grid gap-6">
                {[
                  { title: "Live Doubt Clearing", desc: "Instant Q&A sessions" },
                  { title: "Career Mentorship", desc: "Resume help and mock interviews" },
                ].map((item) => (
                  <div key={item.title} className="rounded-3xl border border-white/10 bg-[#081a25] p-6 transition hover:-translate-y-1">
                    <div className="mb-3 text-sm uppercase tracking-[0.32em] text-cyan-400">{item.title}</div>
                    <p className="text-slate-300">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-24 lg:px-16 bg-[#02121d]">
        <div className="mx-auto max-w-7xl grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-3 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-4 py-2 text-sm uppercase tracking-[0.32em] text-cyan-300">
              Why Choose Us
            </div>
            <h2 className="text-4xl font-semibold text-white sm:text-5xl">
              Features That Set Us <span className="text-cyan-400">Apart</span>
            </h2>
            <p className="max-w-2xl text-lg leading-8 text-slate-400">
              Experience the next generation of education with our innovative features designed to maximize your learning potential.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {featureCards.map((feature) => (
              <div key={feature.title} className="rounded-3xl border border-white/10 bg-[#07111f] p-6 transition hover:-translate-y-1">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-3xl bg-cyan-500/10 text-cyan-300">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                <p className="mt-3 text-slate-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 lg:px-16">
        <div className="mx-auto max-w-7xl text-center">
          <p className="mb-4 inline-flex rounded-full border border-cyan-400/20 bg-cyan-500/10 px-4 py-2 text-sm uppercase tracking-[0.32em] text-cyan-300">
            Student Success Stories
          </p>
          <h2 className="text-4xl font-semibold text-white sm:text-5xl">
            What Our Students Say
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-400">
            Join thousands of happy students who have transformed their learning journey with us.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {testimonials.map((item) => (
            <div key={item.name} className="rounded-3xl border border-white/10 bg-[#07111f] p-6 text-left shadow-[0_30px_80px_rgba(0,0,0,0.2)]">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-cyan-500/10 text-cyan-300">
                <QuoteIcon />
              </div>
              <p className="text-lg text-slate-300">{item.quote}</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-slate-800" />
                <div>
                  <p className="font-semibold text-white">{item.name}</p>
                  <p className="text-sm text-slate-400">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-24 lg:px-16 bg-[#020b16]">
        <div className="mx-auto max-w-7xl rounded-[40px] border border-cyan-400/10 bg-gradient-to-br from-[#081823] to-[#02111b] p-12 text-center shadow-[0_40px_120px_rgba(0,0,0,0.35)]">
          <p className="mb-4 text-sm uppercase tracking-[0.32em] text-cyan-300">Ready to Start Your Journey?</p>
          <h2 className="text-4xl font-semibold text-white sm:text-5xl">Join our community of learners and tutors. Your success story starts here.</h2>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button className="rounded-full bg-cyan-500 px-8 py-4 text-base font-semibold text-slate-950 transition hover:bg-cyan-400" type="button">
              Start Learning
            </button>
            <button className="rounded-full border border-white/10 bg-white/5 px-8 py-4 text-base font-semibold text-white transition hover:bg-white/10" type="button">
              Join as Tutor
            </button>
          </div>
        </div>
      </section>

      <section className="px-6 py-24 lg:px-16 bg-[#020817]">
        <div className="mx-auto max-w-7xl text-center">
          <div className="mb-4 inline-flex rounded-full border border-cyan-400/20 bg-cyan-500/10 px-4 py-2 text-sm uppercase tracking-[0.32em] text-cyan-300">
            Get In Touch
          </div>
          <h2 className="text-4xl font-semibold text-white sm:text-5xl">Lets Start a Conversation</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-400">
            Have questions? Wed love to hear from you. Send us a message and we will respond as soon as possible.
          </p>
          <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="space-y-6 rounded-3xl border border-white/10 bg-[#07111f] p-8">
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-cyan-500/10 text-cyan-300">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.32em] text-cyan-300">Visit Us</p>
                  <p className="mt-3 text-lg text-white">7-1-414/1 ECIL, Hyderabad - 500016</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-cyan-500/10 text-cyan-300">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.32em] text-cyan-300">Call Us</p>
                  <p className="mt-3 text-lg text-white">+91 93927 32341</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-cyan-500/10 text-cyan-300">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.32em] text-cyan-300">Email Us</p>
                  <p className="mt-3 text-lg text-white">info@sklassics.com</p>
                </div>
              </div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-[#07111f] p-8">
              <p className="text-sm uppercase tracking-[0.32em] text-cyan-300">Send a Message</p>
              <p className="mt-2 text-slate-400">We will get back to you within 24 hours.</p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <input className="rounded-2xl border border-white/10 bg-[#03101b] px-4 py-4 text-white outline-none" placeholder="Full Name" />
                <input className="rounded-2xl border border-white/10 bg-[#03101b] px-4 py-4 text-white outline-none" placeholder="Phone Number" />
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <input className="rounded-2xl border border-white/10 bg-[#03101b] px-4 py-4 text-white outline-none" placeholder="Email Address" />
                <select className="rounded-2xl border border-white/10 bg-[#03101b] px-4 py-4 text-white outline-none">
                  <option>Select your role</option>
                  <option>Student</option>
                  <option>Parent</option>
                  <option>Tutor</option>
                </select>
              </div>
              <textarea className="mt-4 h-40 w-full rounded-3xl border border-white/10 bg-[#03101b] px-4 py-4 text-white outline-none" placeholder="Tell us what you need..."></textarea>
              <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-cyan-500 px-6 py-4 text-base font-semibold text-slate-950 transition hover:bg-cyan-400" type="button">
                Send Message
                <ArrowRight className="h-5 w-5" />
              </button>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm text-slate-400">
                <div className="inline-flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-cyan-400" /> Fast Response
                </div>
                <div className="inline-flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-cyan-400" /> Secure Data
                </div>
                <div className="inline-flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-cyan-400" /> Free Consultation
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
