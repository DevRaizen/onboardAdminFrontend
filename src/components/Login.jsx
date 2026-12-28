import { useState } from 'react'
import { Lock } from 'lucide-react'

export default function Login({ onLogin, error, loading }) {
  const [password, setPassword] = useState('')
  const submit = (e) => { e.preventDefault(); onLogin(password) }
  return (
    <main className="grid min-h-screen place-items-center bg-black p-6">
      <form onSubmit={submit} className="w-full max-w-sm space-y-4 rounded-lg bg-white p-8">
        <Lock size={22} />
        <h1 className="text-2xl font-semibold">AAL Group Admin</h1>
        <label className="block text-sm font-medium">
          Admin password
          <input type="password" className="field mt-2" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </label>
        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
        <button className="btn w-full" disabled={loading}>{loading ? 'Signing in…' : 'Sign in'}</button>
      </form>
    </main>
  )
}
