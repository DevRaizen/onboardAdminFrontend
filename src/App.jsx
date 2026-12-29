import { useState } from 'react'
import Login from './components/Login.jsx'
import Sidebar from './components/Sidebar.jsx'
import Inbox from './components/Inbox.jsx'
import { get, setStatus } from './lib/api.js'

export default function App() {
  const [key, setKey] = useState('')
  const [data, setData] = useState(null)
  const [view, setView] = useState('tickets')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function load(password) {
    setLoading(true)
    setError('')
    try {
      const [tickets, clients] = await Promise.all([get('tickets', password), get('clients', password)])
      setKey(password)
      setData({ tickets, clients })
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  async function changeStatus(id, status) {
    setError('')
    try {
      const saved = await setStatus(view, id, status, key)
      setData((d) => ({ ...d, [view]: d[view].map((t) => (t.id === saved.id ? { ...t, status: saved.status } : t)) }))
    } catch (e) {
      setError(e.message)
    }
  }

  if (!data) return <Login onLogin={load} error={error} loading={loading} />

  return (
    <div className="flex min-h-screen flex-col lg:h-screen lg:flex-row">
      <Sidebar view={view} onView={setView} data={data} onSignOut={() => { setData(null); setKey('') }} />
      <Inbox key={view} view={view} items={data[view]} loading={loading} error={error} onRefresh={() => load(key)} onStatus={changeStatus} />
    </div>
  )
}
