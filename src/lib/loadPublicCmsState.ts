import { cache } from 'react'
import { readCmsState } from '@/lib/cms-storage'

// Share one snapshot across the layout, metadata, and page in the same server render.
export const loadPublicCmsState = cache(readCmsState)
