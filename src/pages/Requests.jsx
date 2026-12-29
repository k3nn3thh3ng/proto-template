import { useStore } from '../components/Store.jsx'

function Row({ r, book, children }) {
  return (
    <li className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
      <div>
        <p className="font-semibold">{book ? book.title : 'Unknown book'}</p>
        <p className="text-sm text-slate-600">{r.from === 'You' ? `To ${r.to}` : `From ${r.from}`}</p>
      </div>
      <div className="flex items-center gap-2">
        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-700">{r.status}</span>
        {children}
      </div>
    </li>
  )
}

export default function Requests() {
  const { books, requests, setStatus } = useStore()
  const find = (r) => books.find((b) => b.id === r.book_id)
  const sent = requests.filter((r) => r.from === 'You')
  const received = requests.filter((r) => r.to === 'You')
  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">Requests</h1>
      <section>
        <h2 className="text-lg font-semibold">Received</h2>
        {received.length === 0 && <p className="mt-2 text-slate-600">No requests yet.</p>}
        <ul className="mt-3 space-y-3">
          {received.map((r) => (
            <Row key={r.id} r={r} book={find(r)}>
              {r.status === 'Pending' && (
                <>
                  <button type="button" onClick={() => setStatus(r.id, 'Accepted')} className="rounded-xl bg-brand px-3 py-1.5 text-sm font-medium text-white">Accept</button>
                  <button type="button" onClick={() => setStatus(r.id, 'Declined')} className="rounded-xl border border-slate-300 px-3 py-1.5 text-sm font-medium">Decline</button>
                </>
              )}
            </Row>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="text-lg font-semibold">Sent</h2>
        {sent.length === 0 && <p className="mt-2 text-slate-600">You haven't asked to borrow anything yet.</p>}
        <ul className="mt-3 space-y-3">
          {sent.map((r) => <Row key={r.id} r={r} book={find(r)} />)}
        </ul>
      </section>
    </div>
  )
}
