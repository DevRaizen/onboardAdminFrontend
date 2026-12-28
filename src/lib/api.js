export async function get(path, key) {
  const res = await fetch(`/api/admin/${path}`, { headers: { Authorization: `Bearer ${key}` } })
  if (res.status === 401) throw new Error('Wrong admin password.')
  if (!res.ok) throw new Error('Could not load. The server may be waking up, so try again in a minute.')
  return res.json()
}

export async function setStatus(type, id, status, key) {
  const res = await fetch(`/api/admin/${type}/${id}`, {
    method: 'PATCH',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ status }),
  })
  if (!res.ok) throw new Error('Could not update the status. Try again.')
  return res.json()
}
