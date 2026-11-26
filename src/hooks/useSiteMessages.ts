'use client'

import { createContext, useContext, useMemo } from 'react'
import { useLang } from '@/contexts/LanguageContext'
import { getMessages } from '@/lib/i18n'
import { getV2Messages } from '@/lib/v2-i18n'
import type { OverridesStore } from '@/lib/i18n-overrides'
import {
  applyHomeOverridesToMessages,
  applyHomeOverridesToV2,
} from '@/lib/apply-home-overrides'

export const CMS_UPDATE_KEY = 'sejong-cms-updated'
export const PublicContentContext = createContext<OverridesStore>({})

export function usePublicOverridesStore(): OverridesStore {
  return useContext(PublicContentContext)
}

/** 홈 CMS 오버라이드가 반영된 메시지 */
export function useSiteMessages() {
  const { lang } = useLang()
  const store = usePublicOverridesStore()

  const m = useMemo(
    () => applyHomeOverridesToMessages(getMessages(lang), lang, store),
    [lang, store],
  )
  const v2 = useMemo(
    () => applyHomeOverridesToV2(getV2Messages(lang), lang, store),
    [lang, store],
  )

  return { m, v2, lang }
}

/** 관리자 저장 후 공개 사이트 번역 캐시 갱신 */
export function resetPublicOverridesCache() {
  window.dispatchEvent(new Event(CMS_UPDATE_KEY))
  try {
    localStorage.setItem(CMS_UPDATE_KEY, String(Date.now()))
  } catch {}
}
