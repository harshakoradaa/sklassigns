import React from 'react'

export default function FilterPills({ categories, selected, onSelect }) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
      <div className="flex flex-wrap gap-3">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => onSelect(c)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${selected === c ? 'bg-red-500/15 border border-red-500 text-red-400' : 'bg-[#08101f] border border-white/10 text-slate-300 hover:border-red-500/40'}`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <input placeholder="Search designs..." className="rounded-lg bg-[#061018] border border-white/6 px-4 py-2 text-sm text-slate-300 placeholder:text-slate-500" />
      </div>
    </div>
  )
}
