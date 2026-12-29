import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Browse from './pages/Browse.jsx'
import BookDetails from './pages/BookDetails.jsx'
import MyShelf from './pages/MyShelf.jsx'
import Requests from './pages/Requests.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Browse />} />
        <Route path="/book/:id" element={<BookDetails />} />
        <Route path="/my-shelf" element={<MyShelf />} />
        <Route path="/requests" element={<Requests />} />
        <Route path="*" element={<Browse />} />
      </Route>
    </Routes>
  )
}
