import nexoraLogo from './assets/products/nexora-logo.webp'
import nexoraPortalBs from './assets/products/nexora-portal-bs.webp'
import nexoraPortalEn from './assets/products/nexora-portal-en.webp'
import nexoraOverviewBs from './assets/products/nexora-overview-bs.webp'
import nexoraOverviewEn from './assets/products/nexora-overview-en.webp'
import sentinelLogo from './assets/products/sentinel-logo.webp'
import sentinelDashboardBs from './assets/products/sentinel-dashboard-bs.webp'
import sentinelDashboardEn from './assets/products/sentinel-dashboard-en.webp'
import sentinelDevicesBs from './assets/products/sentinel-devices-bs.webp'
import sentinelDevicesEn from './assets/products/sentinel-devices-en.webp'
import strofaLogo from './assets/products/strofa-logo.webp'
import strofaDesktopBs from './assets/products/strofa-desktop-bs.webp'
import strofaDesktopEn from './assets/products/strofa-desktop-en.webp'
import strofaPhoneBs from './assets/products/strofa-phone-bs.webp'
import strofaPhoneEn from './assets/products/strofa-phone-en.webp'
import type { Copy } from './content'

export type ProductId = keyof Copy['products']['items']

/** `local` is the Bosnian interface, shown to both Bosnian and Serbian readers. */
type Shot = { en: string; local: string; phone?: boolean }

export type Product = {
  id: ProductId
  href: string
  /** Which action gets the button. Sentinel's address is only a sign-in page, so there it is the demo. */
  lead: 'visit' | 'ask'
  logo: { src: string; width: number; height: number; wordmark: boolean }
  /** Same order as `views` in the copy. */
  shots: [Shot, Shot]
}

export const products: Product[] = [
  {
    id: 'nexora',
    href: 'https://nexora-desk.com/',
    lead: 'visit',
    logo: { src: nexoraLogo, width: 905, height: 191, wordmark: true },
    shots: [
      { en: nexoraPortalEn, local: nexoraPortalBs },
      { en: nexoraOverviewEn, local: nexoraOverviewBs },
    ],
  },
  {
    id: 'sentinel',
    href: 'https://sentinel.ztechprime.com/',
    lead: 'ask',
    logo: { src: sentinelLogo, width: 169, height: 192, wordmark: false },
    shots: [
      { en: sentinelDashboardEn, local: sentinelDashboardBs },
      { en: sentinelDevicesEn, local: sentinelDevicesBs },
    ],
  },
  {
    id: 'strofa',
    href: 'https://strofa.ztechprime.com/',
    lead: 'visit',
    logo: { src: strofaLogo, width: 300, height: 89, wordmark: true },
    shots: [
      { en: strofaDesktopEn, local: strofaDesktopBs },
      { en: strofaPhoneEn, local: strofaPhoneBs, phone: true },
    ],
  },
]
