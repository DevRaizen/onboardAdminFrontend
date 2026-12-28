import { Inbox, Users, LogOut } from 'lucide-react'

const links = [{ id: 'tickets', label: 'Customer Tickets', icon: Inbox }, { id: 'clients', label: 'OnBoard Tickets', icon: Users }]

export default function Sidebar({ view, onView, data, onSignOut }) {
  const item = 'flex cursor-pointer items-center gap-3 rounded-md p-3 text-sm'
  return (
    <aside className="flex gap-2 bg-black p-4 text-white lg:w-60 lg:flex-col">
      <p className="hidden p-3 text-lg font-semibold lg:block">AAL Group</p>
      {links.map(({ id, label, icon: Icon }) => (
        <button key={id} onClick={() => onView(id)}
          className={`${item} ${view === id ? 'bg-white font-semibold text-black' : 'text-neutral-400'}`}>
          <Icon size={18} /> {label}
          <span className="ml-auto">{data[id].length}</span>
        </button>
      ))}
      <button onClick={onSignOut} className={`${item} ml-auto text-neutral-400 lg:mt-auto lg:ml-0`}>
        <LogOut size={18} /> Sign out
      </button>
    </aside>
  )
}
