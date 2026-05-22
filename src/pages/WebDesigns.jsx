import { useMemo, useState } from "react"
import DesignCard from "../components/DesignCard"
import FilterPills from "../components/FilterPills"
import StatsBoxes from "../components/StatsBoxes"
import SubscribeBar from "../components/SubscribeBar"
import samples from '../data/webDesignsData'

const categories = ["All", "Restaurant", "SaaS", "Healthcare", "Corporate", "Fitness", "Travel"]

export default function WebDesigns() {
  const [selected, setSelected] = useState('All')

  const filtered = useMemo(() => {
    if (selected === 'All') return samples
    return samples.filter(s => s.category === selected)
  }, [selected])

  return (
    <div className="min-h-screen bg-[#030712] text-white">
      <section className="px-6 py-20 lg:px-16">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-red-400/80">WEB DESIGNS</p>
            <h1 className="mt-6 text-5xl font-semibold leading-tight sm:text-6xl lg:text-7xl">
              Professional <span className="text-red-500">Website Designs</span> for Every
              <span className="block">Industry</span>
            </h1>
            <p className="mt-6 max-w-xl text-slate-400">From restaurants to SaaS, healthcare to travel — explore premium website designs crafted for businesses of all kinds.</p>

            <div className="mt-8 flex gap-4">
              <button className="rounded-full bg-red-500 px-6 py-3 font-semibold">Get Custom Design</button>
              <button className="rounded-full border border-white/10 bg-white/5 px-6 py-3 font-semibold">View All Works</button>
            </div>

            <div className="mt-8 grid w-full max-w-sm grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-2xl font-semibold text-red-400">20+</p>
                <p className="text-sm text-slate-400">Designs</p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-red-400">6+</p>
                <p className="text-sm text-slate-400">Industries</p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-red-400">100%</p>
                <p className="text-sm text-slate-400">Responsive</p>
              </div>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="absolute -right-8 top-6 rotate-6">
              <div className="mb-6 w-56 transform rounded-2xl border border-white/6 bg-[#09101b] p-4 shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
                <img src={samples[0].image} alt="sample" className="h-40 w-full object-cover rounded-lg" />
                <p className="mt-3 text-sm text-slate-300">Restaurant</p>
              </div>
            </div>

            <div className="absolute left-12 top-28 -rotate-6">
              <div className="mb-6 w-48 transform rounded-2xl border border-white/6 bg-[#09101b] p-4 shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
                <img src={samples[1].image} alt="sample" className="h-36 w-full object-cover rounded-lg" />
                <p className="mt-3 text-sm text-slate-300">SaaS</p>
              </div>
            </div>

            <div className="absolute right-12 top-60 rotate-3">
              <div className="mb-6 w-44 transform rounded-2xl border border-white/6 bg-[#09101b] p-4 shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
                <img src={samples[2].image} alt="sample" className="h-32 w-full object-cover rounded-lg" />
                <p className="mt-3 text-sm text-slate-300">Business</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 pb-20 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <p className="text-center text-sm text-slate-400">Click any card to explore the design. These are sample showcases you can customize.</p>

          <div className="mt-6">
            <FilterPills categories={categories} selected={selected} onSelect={setSelected} />

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filtered.map((s) => (
                <DesignCard key={s.title} image={s.image} category={s.category} title={s.title} description={s.description} badge={s.badge} slug={s.slug} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 pb-20 lg:px-16">
        <div className="mx-auto max-w-7xl rounded-2xl bg-gradient-to-r from-[#2b1619] to-[#0f1518] p-12 text-center">
          <h2 className="text-3xl font-semibold">Need a Custom Business Website?</h2>
          <p className="mt-3 text-slate-400">Let us design and build a high-converting website tailored to your industry and audience.</p>
          <div className="mt-6">
            <button className="rounded-full bg-red-500 px-6 py-3 font-semibold">Get Started →</button>
          </div>
        </div>
      </section>

      <section className="px-6 pb-20 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <StatsBoxes />
        </div>
      </section>

      <section className="px-6 pb-24 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <SubscribeBar />
        </div>
      </section>
    </div>
  )
}