import React from 'react'

export default function SubscribeBar() {
  return (
    <div className="mx-auto max-w-7xl">
      <div className="rounded-2xl border border-white/6 bg-gradient-to-r from-[#1b0f14] to-[#0d1014] p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-red-400">STAY UPDATED</p>
            <h3 className="mt-2 text-2xl font-semibold text-white">Get Exclusive Updates</h3>
            <p className="mt-1 text-sm text-slate-400">Subscribe for the latest projects, AI innovations, and wedding platform recommendations.</p>
          </div>

          <div className="mt-4 flex w-full items-center gap-3 sm:mt-0 sm:w-auto">
            <input className="flex-1 rounded-lg border border-white/6 bg-[#061018] px-4 py-3 text-sm text-slate-300" placeholder="Enter your email" />
            <button className="rounded-full bg-red-500 px-5 py-3 text-white font-semibold">Subscribe</button>
          </div>
        </div>
      </div>
    </div>
  )
}
