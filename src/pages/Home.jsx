import { Link } from 'react-router-dom'
import { app } from '../data.js'

export default function Home() {
  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-bold">{app.name}</h1>
      <p className="max-w-prose text-slate-600">{app.pitch}</p>
      <Link
        to="/items"
        className="inline-block rounded-md bg-brand px-4 py-2 text-sm font-medium text-white hover:opacity-90"
      >
        See the items
      </Link>
    </section>
  )
}
