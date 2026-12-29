import { useState } from 'react'
import { Search, RefreshCw } from 'lucide-react'
import Detail from './Detail.jsx'
import { statuses, statusSets } from '../lib/status.js'

export default function Inbox({ view, items, loading, error, onRefresh, onStatus }) {
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState(null)
  const [filter, setFilter] = useState('all')
  const shown = items.filter((i) => (filter === 'all' || i.status === filter) && Object.values(i).join(' ').toLowerCase().includes(query.toLowerCase()))
  const selected = shown.find((i) => i.id === selectedId) ?? shown[0]

  return (
    <main className="grid min-h-0 flex-1 md:grid-cols-[22rem_1fr]">
      <section className="flex min-h-0 flex-col border-r border-neutral-200">
        <div className="space-y-3 border-b border-neutral-200 p-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-semibold capitalize">{view}</h1>
            <button onClick={onRefresh} aria-label="Refresh" className="cursor-pointer">
              <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
            </button>
          </div>
          <label className="relative block">
            <Search size={16} className="absolute top-3 left-3 text-neutral-400" />
            <input aria-label="Search" placeholder="Search" className="field pl-9" value={query} onChange={(e) => setQuery(e.target.value)} />
          </label>
          {(
            <div className="flex flex-wrap gap-1">
              {['all', ...statusSets[view]].map((s) => (
                <button key={s} onClick={() => setFilter(s)} aria-pressed={filter === s}
                  className={`cursor-pointer rounded-full px-3 py-1 text-xs ${filter === s ? 'bg-black text-white' : 'bg-neutral-100'}`}>
                  {statuses[s]?.label ?? 'All'}
                </button>
              ))}
            </div>
          )}
          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
        </div>
        <ul className="max-h-80 overflow-y-auto md:max-h-none">
          {shown.map((i) => (
            <li key={i.id}>
              <button onClick={() => setSelectedId(i.id)}
                className={`w-full cursor-pointer border-b border-l-4 border-b-neutral-200 p-4 text-left ${selected?.id === i.id ? 'border-l-black bg-neutral-100' : 'border-l-transparent'}`}>
                <span className="flex justify-between gap-2 text-sm">
                  <span className="truncate font-semibold">{i.company ?? i.email}</span>
                  <time className="shrink-0 text-neutral-500">{new Date(i.created_at).toLocaleDateString()}</time>
                </span>
                <span className="mt-1 block truncate text-sm text-neutral-600">{i.message ?? i.goals}</span>
                {i.status && <span className="mt-2 block text-xs font-semibold">{statuses[i.status].label}</span>}
              </button>
            </li>
          ))}
          {!shown.length && <li className="p-4 text-sm text-neutral-500">Nothing to show.</li>}
        </ul>
      </section>
      <Detail item={selected} onStatus={onStatus} />
    </main>
  )
}
