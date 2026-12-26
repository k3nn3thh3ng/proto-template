import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Items from './pages/Items.jsx'

// One route per screen in brief.json. Keep this list in step with
// `screens` in src/data.js so the navigation shows every screen.
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/items" element={<Items />} />
        <Route path="*" element={<Home />} />
      </Route>
    </Routes>
  )
}
