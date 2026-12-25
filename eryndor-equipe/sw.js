const prefix = 'eryndor-equipe-'
const cache = prefix + '26926ecd'
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(cache)
  const response = await fetch('./', { cache: 'reload' })
  if (!response.ok) throw Error('Falha ao carregar a vila')
  await c.put('./', response)
  await self.skipWaiting()
})()))
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const name of await caches.keys()) {
    if (name.startsWith(prefix) && name !== cache) await caches.delete(name)
  }
  await self.clients.claim()
})()))
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return
  const path = new URL(e.request.url).pathname
  if (![new URL('./', self.location).pathname, new URL('index.html', self.location).pathname].includes(path)) return
  e.respondWith((async () => {
    try {
      const result = await fetch(e.request)
      if (result.ok) return result
    } catch {}
    return (await caches.open(cache)).match('./')
  })())
})
