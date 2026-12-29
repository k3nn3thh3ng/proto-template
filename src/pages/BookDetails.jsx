import { Link, useParams } from 'react-router-dom'
import { useStore } from '../components/Store.jsx'
import BookCover from '../components/BookCover.jsx'

export default function BookDetails() {
  const { id } = useParams()
  const { books, requests, requestBook } = useStore()
  const book = books.find((b) => b.id === Number(id))
  if (!book) return <p>Book not found. <Link className="text-brand underline" to="/">Back to browse</Link></p>
  const requested = requests.some((r) => r.book_id === book.id && r.from === 'You')
  const mine = book.owner === 'You'
  return (
    <div>
      <Link to="/" className="text-sm text-brand underline">← Back to browse</Link>
      <div className="mt-4 grid gap-6 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 md:grid-cols-[14rem_1fr]">
        <BookCover book={book} className="h-64" />
        <div>
          <h1 className="text-2xl font-bold">{book.title}</h1>
          <p className="text-slate-600">by {book.author}</p>
          <p className="mt-4">{book.description}</p>
          <dl className="mt-4 grid grid-cols-2 gap-2 text-sm">
            <dt className="text-slate-600">Genre</dt><dd>{book.genre}</dd>
            <dt className="text-slate-600">Condition</dt><dd>{book.condition}</dd>
            <dt className="text-slate-600">Owner</dt><dd>{book.owner}{mine ? '' : `, ${book.distance_km} km away`}</dd>
            <dt className="text-slate-600">Status</dt><dd>{book.available ? 'Available' : 'Lent out'}</dd>
          </dl>
          {requested && <p role="status" className="mt-4 rounded-xl bg-brand-soft p-3 text-brand">Requested! {book.owner} will see your request.</p>}
          <button type="button" onClick={() => requestBook(book.id)} disabled={requested || mine || !book.available}
            className="mt-4 rounded-xl bg-brand px-4 py-2 font-medium text-white disabled:bg-slate-400">
            {requested ? 'Requested' : mine ? 'This is your book' : book.available ? 'Request to borrow' : 'Currently lent out'}
          </button>
        </div>
      </div>
    </div>
  )
}
