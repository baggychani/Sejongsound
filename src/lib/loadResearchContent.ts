import type { ResearchContent } from '@/lib/research-content'
import { loadPublicCmsState } from '@/lib/loadPublicCmsState'

export async function loadResearchContent(): Promise<ResearchContent> {
  return (await loadPublicCmsState()).research
}
