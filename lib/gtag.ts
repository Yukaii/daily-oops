// Takem from https://hoangtrinhj.com/using-google-analytics-with-next-js

import { NEXT_PUBLIC_GA_TRACKING_ID } from '@/lib/constants'

// The gtag-init <Script> is `afterInteractive`, so it can run after the first
// effects during hydration. Skip until it exists: the init script already
// records the initial page view, and throwing here takes down the whole page.
const isGtagReady = (): boolean =>
  typeof window !== 'undefined' && typeof window.gtag === 'function'

// https://developers.google.com/analytics/devguides/collection/gtagjs/pages
export const pageview = (url: string) => {
  if (!isGtagReady()) {
    return
  }

  window.gtag('config', NEXT_PUBLIC_GA_TRACKING_ID!, {
    page_path: url,
  })
}

// https://developers.google.com/analytics/devguides/collection/gtagjs/events
export const event = ({
  action,
  category,
  label,
  value,
}: {
  action: string
  category: string
  label: string
  value: number
}) => {
  if (!isGtagReady()) {
    return
  }

  window.gtag('event', action, {
    event_category: category,
    event_label: label,
    value: value,
  })
}
