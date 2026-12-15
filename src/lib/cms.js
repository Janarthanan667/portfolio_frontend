const CMS_URL = (import.meta.env.VITE_CMS_URL || 'http://localhost:3000').replace(/\/$/, '')

export function resolveMediaUrl(url) {
  if (!url) return url
  if (url.startsWith('/api/')) return `${CMS_URL}${url}`
  return url
}

export async function fetchGlobal(slug) {
  try {
    const res = await fetch(`${CMS_URL}/api/globals/${slug}?depth=1`)
    if (!res.ok) return null
    return await res.json()
  } catch {
    return null
  }
}

export async function fetchCollection(slug, sort = 'order') {
  try {
    const res = await fetch(`${CMS_URL}/api/${slug}?limit=50&sort=${encodeURIComponent(sort)}&depth=1`)
    if (!res.ok) return null
    const data = await res.json()
    return Array.isArray(data?.docs) ? data.docs : null
  } catch {
    return null
  }
}

export async function postInquiry(payload) {
  const res = await fetch(`${CMS_URL}/api/inquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!res.ok) {
    throw new Error('Failed to submit inquiry')
  }
  return await res.json()
}
