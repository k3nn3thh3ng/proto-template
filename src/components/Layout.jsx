import { NavLink, Outlet } from 'react-router-dom'
import { app, screens } from '../data.js'
import { StoreProvider } from './Store.jsx'

export default function Layout() {
  return (
    <StoreProvider>
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-3">
          <span className="text-lg font-semibold text-brand">{app.name}</span>
          <nav className="flex flex-wrap gap-1">
            {screens.map((s) => (
              <NavLink
                key={s.path}
                to={s.path}
                end={s.path === '/'}
                className={({ isActive }) =>
                  `rounded-md px-3 py-1.5 text-sm font-medium ${
                    isActive ? 'bg-brand-soft text-brand' : 'text-slate-600 hover:bg-slate-100'
                  }`
                }
              >
                {s.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-8">
        <Outlet />
      </main>
      <footer className="mx-auto max-w-5xl px-4 pb-8 text-xs text-slate-400">
        Prototype with sample data only.
      </footer>
    </div>
    </StoreProvider>
  )
}
