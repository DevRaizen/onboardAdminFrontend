import { useState } from 'react'
import { Inbox, Users, CircleCheck, KeyRound, Eye, EyeOff, ArrowRight, LoaderCircle } from 'lucide-react'

const features = [
  { icon: Inbox, text: 'Read and answer support tickets' },
  { icon: Users, text: 'Review new client details and goals' },
  { icon: CircleCheck, text: 'Track what is open, in action or done' },
]

export default function Login({ onLogin, error, loading }) {
  const [password, setPassword] = useState('')
  const [visible, setVisible] = useState(false)
  const submit = (e) => { e.preventDefault(); onLogin(password) }

  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      <section className="hidden flex-col justify-between bg-black p-14 text-white lg:flex">
        <p className="text-lg font-semibold">AAL Group</p>
        <div>
          <h2 className="max-w-md text-4xl leading-tight font-semibold tracking-tight">Every client request in one place.</h2>
          <ul className="mt-10 max-w-md divide-y divide-neutral-800 border-y border-neutral-800">
            {features.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-4 py-5 text-neutral-300"><Icon size={20} /> {text}</li>
            ))}
          </ul>
        </div>
        <p className="text-sm text-neutral-500">Developed by AAL Group</p>
      </section>

      <section className="grid place-items-center p-6">
        <form onSubmit={submit} className="w-full max-w-sm">
          <h1 className="text-3xl font-semibold tracking-tight">Admin sign in</h1>
          <p className="mt-2 text-neutral-500">Enter your password to continue.</p>
          <label htmlFor="password" className="mt-8 block text-sm font-medium">Admin password</label>
          <div className="relative mt-2">
            <KeyRound size={18} className="absolute top-3.5 left-3.5 text-neutral-400" />
            <input id="password" type={visible ? 'text' : 'password'} className="field py-3 pr-12 pl-11"
              value={password} onChange={(e) => setPassword(e.target.value)} required autoFocus />
            <button type="button" onClick={() => setVisible(!visible)} aria-label={visible ? 'Hide password' : 'Show password'}
              className="absolute top-3.5 right-3.5 cursor-pointer text-neutral-500">
              {visible ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          {error && <p role="alert" className="mt-3 text-sm text-red-700">{error}</p>}
          <button className="btn mt-6 w-full py-3" disabled={loading}>
            {loading ? <><LoaderCircle size={18} className="animate-spin" /> Signing in</> : <>Sign in <ArrowRight size={18} /></>}
          </button>
        </form>
      </section>
    </main>
  )
}
