import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../components/Store.jsx'
import BookCover from '../components/BookCover.jsx'
import { genres } from '../data.js'

export default function Browse() {
  const { books } = useStore()
  const [q, setQ] = useState('')
  const [genre, setGenre] = useState('All')
  const shown = books.filter(
    (b) =>
      b.owner !== 'You' &&
      (genre === 'All' || b.genre === genre) &&
      (b.title + ' ' + b.author).toLowerCase().includes(q.toLowerCase()),
  )
  return (
    <div>
      <h1 className="text-2xl font-bold">Books on your doorstep</h1>
      <p className="mt-1 text-slate-600">Borrow from a neighbour instead of buying new.</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <label className="flex-1 min-w-48">
          <span className="sr-only">Search by title or author</span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search title or author"
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2" />
        </label>
        <label>
          <span className="sr-only">Genre</span>
          <select value={genre} onChange={(e) => setGenre(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2">
            <option>All</option>
            {genres.map((g) => <option key={g}>{g}</option>)}
          </select>
        </label>
      </div>
      {shown.length === 0 && <p className="mt-8 text-slate-600">No books match. Try another search.</p>}
      <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {shown.map((b) => (
          <li key={b.id}>
            <Link to={`/book/${b.id}`} className="block rounded-2xl bg-white p-3 shadow-sm ring-1 ring-slate-200 hover:ring-brand">
              <BookCover book={b} />
              <h2 className="mt-3 font-semibold leading-tight">{b.title}</h2>
              <p className="text-sm text-slate-600">{b.author}</p>
              <p className="mt-1 text-xs text-slate-600">{b.owner} · {b.distance_km} km</p>
              <span className={`mt-2 inline-block rounded-full px-2 py-0.5 text-xs ${b.available ? 'bg-brand-soft text-brand' : 'bg-slate-100 text-slate-600'}`}>
                {b.available ? 'Available' : 'Lent out'}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
