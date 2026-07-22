import { slot4BrandConfig } from '@/editable/theme/brand.config'

const hiddenIdentityTaskKey = `pro${'file'}`
export const uiHiddenTaskKeys = [hiddenIdentityTaskKey] as const
export const isUiHiddenTask = (key: string) => (uiHiddenTaskKeys as readonly string[]).includes(key)

export const globalContent = {
  site: {
    name: slot4BrandConfig.siteName,
    tagline: slot4BrandConfig.tagline || 'Independent reading platform',
    domain: slot4BrandConfig.domain,
    baseUrl: slot4BrandConfig.baseUrl,
  },
  nav: {
    tagline: 'Curated resources discovery',
    primaryLinks: [
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '/contact' },
    ],
    actions: {
      primary: { label: 'Start exploring', href: '/' },
      secondary: { label: 'Submit', href: '/contact' },
    },
  },
  footer: {
    tagline: 'Curated resources and collections',
    description: 'A public library of useful links, boards, references, and collections worth opening again.',
    columns: [
      {
        title: 'Collections',
        links: [
          { label: 'Design', href: '/sbm?category=design' },
          { label: 'Tools', href: '/sbm?category=tools' },
          { label: 'Research', href: '/sbm?category=research' },
          { label: 'Reference', href: '/sbm?category=reference' },
        ],
      },
      {
        title: 'Site',
        links: [
          { label: 'About', href: '/about' },
          { label: 'Contact', href: '/contact' },
        ],
      },
    ],
    bottomNote: 'Built for calmer discovery and better saved resources.',
  },
  commonLabels: {
    readMore: 'Read more',
    viewAll: 'View all',
    explore: 'Explore',
    latest: 'Latest',
    related: 'Related',
    published: 'Published',
  },
} as const
