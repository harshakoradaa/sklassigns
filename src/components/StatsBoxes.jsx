import React from 'react'

export default function StatsBoxes() {
  const items = [
    { value: '50+', label: 'Projects Delivered' },
    { value: '30+', label: 'AI Solutions' },
    { value: '100+', label: 'Happy Clients' },
    { value: '5+', label: 'Years Experience' },
  ]

  return (
    <div className="mx-auto max-w-7xl">
      <div className="grid gap-6 md:grid-cols-4">
        {items.map((it) => (
          <div key={it.label} className="rounded-2xl border border-white/6 bg-[#07101f] p-6 text-center">
            <p className="text-2xl font-semibold text-red-400">{it.value}</p>
            <p className="mt-2 text-sm text-slate-400">{it.label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
