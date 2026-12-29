import { Mail, Building2, UserRound } from 'lucide-react'
import { statuses, statusSets } from '../lib/status.js'

export default function Detail({ item, onStatus }) {
  if (!item) return <section className="p-8 text-neutral-500">Select an entry to read it.</section>
  return (
    <section className="overflow-y-auto p-6 lg:p-10">
      <p className="text-sm text-neutral-500">#{item.id}, received {new Date(item.created_at).toLocaleString()}</p>
      <h2 className="mt-2 text-2xl font-semibold break-words">{item.company ?? item.email}</h2>
      {item.status && (
        <div role="group" aria-label="Status" className="mt-5 flex flex-wrap gap-2">
          {statusSets[item.company ? 'clients' : 'tickets'].map((value) => { const { label, icon: Icon } = statuses[value]; return (
            <button key={value} onClick={() => onStatus(item.id, value)} aria-pressed={item.status === value}
              className={`flex cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-sm ${item.status === value ? 'border-black bg-black text-white' : 'border-neutral-200'}`}>
              <Icon size={16} /> {label}
            </button>
          )})}
        </div>
      )}
      {item.company && (
        <ul className="mt-5 space-y-2 text-sm">
          <li className="flex items-center gap-3"><Building2 size={16} /> {item.industry}</li>
          <li className="flex items-center gap-3"><UserRound size={16} /> {item.contact}</li>
          <li className="flex items-center gap-3"><Mail size={16} /> {item.email}</li>
        </ul>
      )}
      <p className="mt-6 max-w-prose border-t border-neutral-200 pt-6 leading-7 break-words whitespace-pre-wrap">
        {item.message ?? item.goals}
      </p>
      <a href={`mailto:${item.email}`} className="btn mt-8"><Mail size={16} /> Reply by email</a>
    </section>
  )
}
