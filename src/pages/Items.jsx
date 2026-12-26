import { useState } from 'react'
import { items } from '../data.js'

export default function Items() {
  const [filter, setFilter] = useState('All')
  const shown = filter === 'All' ? items : items.filter((i) => i.status === filter)

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Items</h1>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="rounded-md border border-slate-300 bg-white px-2 py-1 text-sm"
        >
          <option>All</option>
          <option>Open</option>
          <option>Done</option>
        </select>
      </div>
      <ul className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
        {shown.map((i) => (
          <li key={i.id} className="flex items-center justify-between px-4 py-3">
            <span>{i.title}</span>
            <span className="text-xs text-slate-500">{i.status}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
