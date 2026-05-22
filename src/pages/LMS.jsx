import { ArrowRight, BookOpen, CalendarCheck, CircleDollarSign, Clock3, LayoutGrid, ShieldCheck, Sparkles } from "lucide-react";

function LMS() {
  return (
    <main className="bg-[#020817] text-white">
      <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.16),_transparent_25%),radial-gradient(circle_at_bottom_right,_rgba(14,165,233,0.14),_transparent_30%),#020817] px-6 py-24 sm:px-10 lg:px-16">
        <div className="relative mx-auto max-w-7xl">
          <div className="grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-3 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-200">
                <Sparkles className="h-4 w-4" />
                Modern LMS for learners, tutors and organizations.
              </div>
              <div>
                <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
                  Build a smarter learning experience with LMS that scales.
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
                  Sklassics LMS gives you course management, batch automation, content delivery, live classes and certification workflows — all in one elegant dashboard.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <a href="#features" className="inline-flex items-center gap-3 rounded-full bg-emerald-400 px-6 py-4 text-base font-semibold text-slate-950 transition hover:bg-emerald-300">
                  Explore features
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a href="#demo" className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-6 py-4 text-base font-semibold text-white transition hover:border-emerald-300 hover:text-emerald-300">
                  Request demo
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[
                  { label: "90% course completion", value: "90%" },
                  { label: "4.9/5 learner rating", value: "4.9" },
                  { label: "50+ courses launched", value: "50+" },
                  { label: "24/7 support", value: "24/7" },
                ].map((item) => (
                  <div key={item.label} className="rounded-3xl border border-white/10 bg-white/5 p-5 text-center">
                    <p className="text-3xl font-bold text-emerald-300">{item.value}</p>
                    <p className="mt-2 text-sm uppercase tracking-[0.35em] text-slate-400">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="overflow-hidden rounded-[40px] border border-white/10 bg-white/5 shadow-[0_45px_120px_rgba(0,0,0,0.35)]">
              <img
                src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=1200&q=80"
                alt="Learning management dashboard"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="bg-[#07131f] px-6 py-24 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm uppercase tracking-[0.4em] text-emerald-300/80">LMS features</p>
            <h2 className="mt-4 text-4xl font-bold sm:text-5xl">Everything you need for modern education delivery.</h2>
            <p className="mt-5 text-lg leading-8 text-slate-400">
              From learner onboarding to live classes, assessments and analytics — this LMS is designed for actual education teams and fast-growing academies.
            </p>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {[
              {
                title: "Course Builder & Curriculum",
                description: "Create structured courses with modules, lessons, quizzes and downloadable resources in minutes.",
                icon: BookOpen,
              },
              {
                title: "Live Classes & Attendance",
                description: "Schedule live sessions, manage attendance and share recordings instantly with your learners.",
                icon: CalendarCheck,
              },
              {
                title: "Assessments & Certificates",
                description: "Auto-grade tests, track performance and issue branded certificates on completion.",
                icon: ShieldCheck,
              },
              {
                title: "Smart Analytics",
                description: "Measure learner progress, completion rates and engagement with real-time dashboards.",
                icon: LayoutGrid,
              },
            ].map((feature) => (
              <div key={feature.title} className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-[0_25px_45px_rgba(0,0,0,0.18)] transition hover:-translate-y-1">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-emerald-400/10 text-emerald-300 shadow-lg">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-2xl font-semibold text-white">{feature.title}</h3>
                <p className="mt-3 text-slate-300 leading-7">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white text-slate-950 px-6 py-24 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.4em] text-emerald-500">Why choose sklassigns LMS?</p>
              <h2 className="mt-4 text-4xl font-bold sm:text-5xl">Designed for educators, learners and enterprises.</h2>
              <p className="mt-6 text-lg leading-8 text-slate-600">
                Unlock faster onboarding, more engaged learners, and measurable growth across batches with a learning platform built for scalability.
              </p>
              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {[
                  { icon: Clock3, label: "Self-paced learning" },
                  { icon: CircleDollarSign, label: "Flexible pricing" },
                  { icon: ShieldCheck, label: "Secure data protection" },
                  { icon: Sparkles, label: "Exceptional UX" },
                ].map((item) => (
                  <div key={item.label} className="rounded-3xl border border-slate-200/80 bg-slate-50 p-6 shadow-sm flex items-center gap-4">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-400/10 text-emerald-500">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <span className="font-semibold text-slate-900">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[32px] border border-slate-200/80 bg-slate-950 p-8 shadow-xl">
              <div className="grid gap-4">
                <div className="rounded-3xl bg-slate-900 p-6">
                  <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Active batches</p>
                  <p className="mt-3 text-3xl font-bold text-white">12 live batches</p>
                </div>
                <div className="rounded-3xl bg-slate-900 p-6">
                  <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Popular course</p>
                  <p className="mt-3 text-2xl font-semibold text-white">Full-stack Web Development</p>
                </div>
                <div className="rounded-3xl bg-slate-900 p-6">
                  <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Student success</p>
                  <p className="mt-3 text-3xl font-bold text-white">86% placement</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="demo" className="bg-[#020817] px-6 py-24 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl rounded-[40px] border border-white/10 bg-white/5 p-10 shadow-[0_45px_120px_rgba(0,0,0,0.35)] backdrop-blur-xl">
          <div className="grid gap-12 xl:grid-cols-[0.98fr_1.02fr] xl:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.4em] text-emerald-300/80">Ready to launch</p>
              <h2 className="mt-4 text-4xl font-bold sm:text-5xl">Your training platform is ready in minutes.</h2>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                Set up classrooms, upload content, invite learners and start live sessions without complex integrations. Everything is already built for you.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <button type="button" className="inline-flex items-center justify-center gap-3 rounded-full bg-emerald-400 px-7 py-4 text-base font-semibold text-slate-950 transition hover:bg-emerald-300">
                  Get LMS demo
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button type="button" className="inline-flex items-center justify-center gap-3 rounded-full border border-white/20 bg-white/10 px-7 py-4 text-base font-semibold text-white transition hover:border-emerald-300 hover:text-emerald-300">
                  Talk with our team
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="rounded-[32px] bg-[#081826] p-8 shadow-xl">
              <div className="space-y-4">
                <div className="rounded-3xl bg-slate-950/80 p-6">
                  <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Course preview</p>
                  <div className="mt-5 grid gap-4">
                    {['Intro to UI', 'Live class schedule', 'Student analytics', 'Certificate issuance'].map((feature) => (
                      <div key={feature} className="flex items-center gap-3 text-slate-200">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-400/10 text-emerald-300">✓</span>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-3xl bg-slate-900/80 p-6">
                  <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Trusted by</p>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {['Codemind', 'FutureLabs', 'CampusEdge', 'SkillPulse'].map((partner) => (
                      <div key={partner} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200">
                        {partner}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default LMS;