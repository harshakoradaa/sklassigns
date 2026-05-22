import { useParams, Link } from 'react-router-dom'
import samples from '../data/webDesignsData'

export default function DesignDetail(){
  const { slug } = useParams()
  const item = samples.find(s => s.slug === slug)

  if(!item) return (
    <div className="min-h-screen flex items-center justify-center text-white bg-[#030712]">
      <div className="text-center">
        <h2 className="text-2xl font-semibold">Design not found</h2>
        <Link to="/webdesigns" className="mt-4 inline-block text-red-400">Back to designs</Link>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-[#030712] text-white px-6 py-12 lg:px-16">
      <div className="mx-auto max-w-4xl">
        <Link to="/webdesigns" className="text-sm text-slate-400">← Back</Link>
        <h1 className="mt-4 text-4xl font-semibold">{item.title}</h1>
        <p className="mt-2 text-slate-400">{item.description}</p>

        <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-[#07101f]">
          <img src={item.image} alt={item.title} className="w-full object-cover" />
        </div>

        <div className="mt-6 flex items-center gap-4">
          <button className="rounded-full bg-red-500 px-6 py-3 font-semibold">Start a Project</button>
          <button type="button" className="text-sm text-red-400">Visit Live (placeholder)</button>
        </div>
      </div>
    </div>
  )
}
