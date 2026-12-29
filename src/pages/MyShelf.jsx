import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../components/Store.jsx'
import { genres, conditions } from '../data.js'

export default function MyShelf() {
  const { books, addBook, toggleAvailable } = useStore()
  const mine = books.filter((b) => b.owner === 'You')
  const [form, setForm] = useState({ title: '', author: '', genre: genres[0], condition: conditions[1] })
  const [msg, setMsg] = useState('')
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    addBook(form)
    setMsg(`"${form.title}" is now on your shelf.`)
    setForm({ ...form, title: '', author: '' })
  }
  const field = 'mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2'
  return (
    <div className="grid gap-8 md:grid-cols-2">
      <section>
        <h1 className="text-2xl font-bold">My shelf</h1>
        {mine.length === 0 && <p className="mt-4 text-slate-600">Nothing listed yet.</p>}
        <ul className="mt-4 space-y-3">
          {mine.map((b) => (
            <li key={b.id} className="flex items-center justify-between gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
              <div>
                <Link to={`/book/${b.id}`} className="font-semibold hover:underline">{b.title}</Link>
                <p className="text-sm text-slate-600">{b.author} · {b.condition}</p>
              </div>
              <button type="button" onClick={() => toggleAvailable(b.id)} aria-pressed={b.available}
                className={`shrink-0 rounded-full px-3 py-1 text-sm font-medium ${b.available ? 'bg-brand text-white' : 'bg-slate-200 text-slate-800'}`}>
                {b.available ? 'Available' : 'Lent out'}
              </button>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <form onSubmit={submit} className="space-y-3 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
          <h2 className="text-lg font-semibold">Add a book</h2>
          <label className="block text-sm">Title<input required value={form.title} onChange={set('title')} className={field} /></label>
          <label className="block text-sm">Author<input required value={form.author} onChange={set('author')} className={field} /></label>
          <label className="block text-sm">Genre<select value={form.genre} onChange={set('genre')} className={field}>{genres.map((g) => <option key={g}>{g}</option>)}</select></label>
          <label className="block text-sm">Condition<select value={form.condition} onChange={set('condition')} className={field}>{conditions.map((c) => <option key={c}>{c}</option>)}</select></label>
          <button type="submit" className="rounded-xl bg-brand px-4 py-2 font-medium text-white">Add to my shelf</button>
          {msg && <p role="status" className="rounded-xl bg-brand-soft p-3 text-sm text-brand">{msg}</p>}
        </form>
      </section>
    </div>
  )
}
