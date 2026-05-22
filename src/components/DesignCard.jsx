import { Link } from 'react-router-dom'

export default function DesignCard({ image, category, title, description, badge, slug }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#07101f] p-5 transition hover:-translate-y-1">
      <div className="relative mb-4 overflow-hidden rounded-xl bg-slate-900">
        <img src={image} alt={title} className="h-44 w-full object-cover transition duration-500 group-hover:scale-105" />
        {badge && (
          <div className="absolute right-3 top-3 inline-flex items-center gap-2 rounded-full bg-black/60 px-3 py-1 text-xs text-red-400">
            {badge}
          </div>
        )}
        <div className="absolute left-3 top-3 rounded-full bg-black/50 px-3 py-1 text-xs text-slate-200">{category}</div>
      </div>

      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm text-slate-400">{description}</p>

      <div className="mt-4 flex items-center justify-between">
        <Link className="text-sm text-red-400 hover:text-red-300" to={`/webdesigns/${slug}`}>View Code ↗</Link>
        <div className="h-7 w-7 rounded-full bg-white/5 flex items-center justify-center text-xs text-slate-300">•</div>
      </div>
    </div>
  )
}
