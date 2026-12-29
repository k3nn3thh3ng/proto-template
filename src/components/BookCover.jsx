import { coverColours } from '../data.js'

export default function BookCover({ book, className = 'h-40' }) {
  const colour = coverColours[book.id % coverColours.length]
  return (
    <div
      className={`flex items-end rounded-xl p-3 text-white shadow-inner ${className}`}
      style={{ backgroundColor: colour }}
      aria-hidden="true"
    >
      <span className="text-sm font-semibold leading-tight">{book.title}</span>
    </div>
  )
}
