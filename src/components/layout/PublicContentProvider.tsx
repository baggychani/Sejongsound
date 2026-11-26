'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { CMS_UPDATE_KEY, PublicContentContext } from '@/hooks/useSiteMessages'
import type { OverridesStore } from '@/lib/i18n-overrides'

export function PublicContentProvider({ store, children }: { store: OverridesStore; children: React.ReactNode }) {
  const pathname = usePathname()
  const previous = useRef({ pathname, store })
  const [updated, setUpdated] = useState<{ initial: OverridesStore; overrides: OverridesStore } | null>(null)

  useEffect(() => {
    let pending: AbortController | null = null

    async function refresh() {
      if (pending) return
      const request = new AbortController()
      pending = request
      try {
        const response = await fetch('/api/i18n-overrides', { cache: 'no-store', signal: request.signal })
        if (response.ok) {
          const overrides = await response.json() as OverridesStore
          if (!request.signal.aborted) setUpdated({ initial: store, overrides })
        }
      } catch {
        // Keep showing the latest available snapshot until a refresh succeeds.
      } finally {
        if (pending === request) pending = null
      }
    }

    function onSave() {
      pending?.abort()
      pending = null
      void refresh()
    }

    function onStorage(event: StorageEvent) {
      if (event.key === CMS_UPDATE_KEY) onSave()
    }

    function onVisible() {
      if (document.visibilityState === 'visible') void refresh()
    }

    // Client navigation can reuse the layout and its older server snapshot.
    if (previous.current.pathname !== pathname && previous.current.store === store) void refresh()
    previous.current = { pathname, store }

    window.addEventListener('focus', refresh)
    window.addEventListener('storage', onStorage)
    window.addEventListener(CMS_UPDATE_KEY, onSave)
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      pending?.abort()
      window.removeEventListener('focus', refresh)
      window.removeEventListener('storage', onStorage)
      window.removeEventListener(CMS_UPDATE_KEY, onSave)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [pathname, store])

  const current = updated?.initial === store ? updated.overrides : store
  return <PublicContentContext.Provider value={current}>{children}</PublicContentContext.Provider>
}
