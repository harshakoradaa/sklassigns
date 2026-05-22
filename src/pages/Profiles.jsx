import { Link } from "react-router-dom";
import { ArrowRight, Search } from "lucide-react";

const samples = [
  { title: "Data Scientist Portfolio", tag: "Developer", img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80" },
  { title: "Tech Student Portfolio", tag: "Developer", img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80" },
  { title: "Developer Portfolio", tag: "Developer", img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80" },
  { title: "Web Developer Portfolio", tag: "Developer", img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80" },
  { title: "Fullstack Developer Portfolio", tag: "Developer", img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80" },
  { title: "Doctor Portfolio", tag: "Medical", img: "https://images.unsplash.com/photo-1525182008055-f88b95ff7980?auto=format&fit=crop&w=900&q=80" },
  { title: "Marketing Portfolio", tag: "Marketing", img: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=900&q=80" },
  { title: "Student Portfolio", tag: "Student", img: "https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?auto=format&fit=crop&w=900&q=80" },
  { title: "Software Engineer Portfolio", tag: "Developer", img: "https://images.unsplash.com/photo-1502767089025-6572583495b9?auto=format&fit=crop&w=900&q=80" },
];

function Profiles() {
  return (
    <main className="bg-[#020817] text-white">
      <section className="px-6 py-20 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <nav className="text-sm text-slate-400 mb-4">Home &gt; Profile &amp; Portfolio</nav>
            <h1 className="text-5xl font-bold leading-tight sm:text-6xl lg:text-7xl">
              Stunning Portfolios
              <br />
              <span className="text-red-500">For Every Photographer</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-slate-400">
              Developer portfolios, designer showcases, photographer galleries, freelancer resumes — explore beautifully crafted profile website designs.
            </p>

            <div className="mt-6 flex gap-3">
              <Link to="/webdesigns" className="inline-flex items-center gap-2 rounded-full bg-red-500 px-6 py-3 text-sm font-semibold text-white hover:bg-red-400">
                Browse Designs
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:border-red-500">
                Request Custom
              </button>
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="relative h-72">
              <img src="https://images.unsplash.com/photo-1521334884684-d80222895322?auto=format&fit=crop&w=1000&q=80" alt="hero" className="absolute right-0 top-0 h-full w-auto rounded-2xl object-cover shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 px-6 py-16 sm:px-10 lg:px-16 bg-[#07131f]">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-semibold">Profile Design Samples</h2>
            <div className="flex items-center gap-3">
              <div className="hidden md:flex items-center gap-3">
                {['All','Developer','Designer','Photographer','Freelancer','Agency','Artist'].map(tag => (
                  <button key={tag} className={`rounded-full px-4 py-2 text-sm ${tag==='All' ? 'bg-red-500 text-white' : 'bg-white/5 text-slate-300'}`}>{tag}</button>
                ))}
              </div>
              <div className="relative">
                <input className="rounded-full bg-slate-900 border border-white/10 px-4 py-2 pl-10 text-sm placeholder:text-slate-400" placeholder="Search designs..." />
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {samples.map(item => (
              <div key={item.title} className="group rounded-2xl overflow-hidden border border-white/10 bg-slate-950 shadow-lg transition hover:-translate-y-1">
                <div className="relative h-44 overflow-hidden bg-slate-900">
                  <img src={item.img} alt={item.title} className="h-full w-full object-cover transition group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-slate-400">{item.tag}</div>
                    <div className="text-xs text-slate-400">Top Pick</div>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-3 text-sm text-slate-400">Professional portfolio showcasing projects, achievements and clean UI.</p>
                  <div className="mt-4 flex items-center justify-between">
                    <button className="text-sm text-red-400 inline-flex items-center gap-2">Visit Website <ArrowRight className="h-4 w-4" /></button>
                    <button className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-300">Preview</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl text-center">
          <h3 className="text-3xl font-semibold">Want a Custom Profile Website?</h3>
          <p className="mt-4 text-slate-400">Let us build a stunning portfolio or profile website tailored to your personal brand.</p>
          <div className="mt-6">
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-red-500 px-6 py-3 text-sm font-semibold text-white hover:bg-red-400">Get Started <ArrowRight className="h-4 w-4"/></Link>
          </div>
        </div>
      </section>

      <section className="bg-[#07131f] px-6 py-16 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {['50+','30+','100+','5+'].map((v,i)=> (
            <div key={i} className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center">
              <div className="text-2xl font-bold text-red-400">{v}</div>
              <div className="mt-2 text-sm text-slate-400">{['Projects Delivered','AI Solutions','Happy Clients','Years Experience'][i]}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-16 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl rounded-2xl border border-white/10 bg-white/5 p-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h4 className="text-xl font-semibold">Get Exclusive Updates</h4>
              <p className="mt-2 text-sm text-slate-400">Subscribe for the latest projects, innovations, and platform recommendations.</p>
            </div>
            <div className="flex items-center gap-3">
              <input className="rounded-full bg-slate-900 border border-white/10 px-4 py-2 text-sm text-white placeholder:text-slate-500" placeholder="Enter your email" />
              <button className="rounded-full bg-red-500 px-5 py-2 text-sm font-semibold text-white hover:bg-red-400">Subscribe</button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Profiles;