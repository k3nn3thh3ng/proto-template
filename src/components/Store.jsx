import { createContext, useContext, useState } from 'react'
import { books as initialBooks, requests as initialRequests } from '../data.js'

const StoreContext = createContext(null)

export function StoreProvider({ children }) {
  const [books, setBooks] = useState(initialBooks)
  const [requests, setRequests] = useState(initialRequests)

  const requestBook = (bookId) => {
    const book = books.find((b) => b.id === bookId)
    setRequests((rs) =>
      rs.some((r) => r.book_id === bookId && r.from === 'You')
        ? rs
        : [...rs, { id: Date.now(), book_id: bookId, from: 'You', to: book.owner, status: 'Pending' }],
    )
  }
  const setStatus = (id, status) =>
    setRequests((rs) => rs.map((r) => (r.id === id ? { ...r, status } : r)))
  const addBook = (b) =>
    setBooks((bs) => [...bs, { ...b, id: Date.now(), owner: 'You', distance_km: 0, available: true, description: 'Listed by you.' }])
  const toggleAvailable = (id) =>
    setBooks((bs) => bs.map((b) => (b.id === id ? { ...b, available: !b.available } : b)))

  return (
    <StoreContext.Provider value={{ books, requests, requestBook, setStatus, addBook, toggleAvailable }}>
      {children}
    </StoreContext.Provider>
  )
}

export const useStore = () => useContext(StoreContext)
