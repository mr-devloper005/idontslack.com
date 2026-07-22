import { slot4BrandConfig } from '@/editable/theme/brand.config'

const identityTaskKey = `pro${'file'}`

export const pagesContent = {
  home: {
    metadata: {
      title: 'Curated bookmarks, collections, and resources',
      description: 'Explore useful links, collections, references, and resource shelves through a calmer public library experience.',
      openGraphTitle: 'Curated bookmarks, collections, and resources',
      openGraphDescription: 'Discover useful links, collections, references, and resource shelves in one focused public library.',
      keywords: ['resource discovery', 'bookmark collections', 'curated links', 'reference library'],
    },
    hero: {
      badge: 'Curated discovery',
      title: ['Find what', 'matters next.'],
      description: 'A focused place to explore useful resources, saved references, and curated collections without the noise.',
      primaryCta: { label: 'Start browsing', href: '/sbm' },
      secondaryCta: { label: 'Search the archive', href: '/search' },
      searchPlaceholder: 'Search resources, collections, and topics',
      focusLabel: 'Collection',
      featureCardBadge: 'Featured find',
      featureCardTitle: 'A cleaner way to move through useful links.',
      featureCardDescription: 'Browse, compare, and open the right source with context close at hand.',
    },
    intro: {
      badge: 'About the library',
      title: 'Built for saving, scanning, and rediscovering useful links.',
      paragraphs: [
        'The public experience is centered on curated resources and collections, so visitors can move from a shelf to a source without extra noise.',
        'Each bookmark keeps its title, source, category, tags, and notes close together, making the archive easier to scan and trust.',
        'Search, collection links, and detail pages are designed around discovery first: find the useful thing, understand why it matters, then open the source.',
      ],
      sideBadge: 'At a glance',
      sidePoints: [
        'Collection-first browsing for saved links and references.',
        'Source domains visible before visitors leave the site.',
        'Fast shelves for tools, research, design, and reference material.',
        'Direct submission workflow for adding useful resources.',
      ],
      primaryLink: { label: 'Browse resources', href: '/sbm' },
      secondaryLink: { label: 'Search the library', href: '/search' },
    },
    cta: {
      badge: 'Add a find',
      title: 'Found something useful enough to save?',
      description: 'Submit a title, source URL, category, and notes so the next visitor understands why the link belongs in the library.',
      primaryCta: { label: 'Add resource', href: '/create' },
      secondaryCta: { label: 'Contact us', href: '/contact' },
    },
    taskSection: {
      heading: 'Latest {label}',
      descriptionSuffix: 'Browse the newest resources in this shelf.',
    },
  },
  about: {
    badge: 'About the library',
    title: 'A calmer way to collect and rediscover the web.',
    description: `${slot4BrandConfig.siteName} exists for saved links that need more than a browser folder: context, source clarity, and collection-level browsing.`,
    paragraphs: [
      'The site keeps the public experience focused on resources: what the link is, where it leads, why it is useful, and which shelf it belongs on.',
      'That focus makes browsing feel quieter and more intentional, with fewer generic surfaces and more pathways into useful collections.',
    ],
    values: [
      {
        title: 'Curated before crowded',
        description: 'Useful links are easier to trust when category, source, and notes are visible before the click.',
      },
      {
        title: 'Collections over feeds',
        description: 'Shelves give resources a durable home so good finds can be rediscovered later.',
      },
      {
        title: 'Source-first clarity',
        description: 'Domain chips, resource actions, and quick facts make every outbound visit feel deliberate.',
      },
    ],
  },
  contact: {
    eyebrow: `Contact ${slot4BrandConfig.siteName}`,
    title: 'Suggest a shelf, report a source, or ask about the library.',
    description: 'Send a note about resource submissions, collection ideas, partnerships, or anything that would make discovery clearer.',
    formTitle: 'Send a message',
  },

  search: {
    metadata: {
      title: 'Search',
      description: 'Search resources, collections, categories, tags, and source domains.',
    },
    hero: {
      badge: 'Search the library',
      title: 'Find resources by topic, shelf, or source.',
      description: 'Use keywords, categories, domains, and resource types to move through the public archive faster.',
      placeholder: 'Search by keyword, topic, category, or domain',
    },
    resultsTitle: 'Latest searchable resources',
  },
  create: {
    metadata: {
      title: 'Create',
      description: 'Submit a new resource for the library.',
    },
    locked: {
      badge: 'Curator access',
      title: 'Login to add a resource.',
      description: 'Use your account to open the resource workspace and submit useful links with source details and notes.',
    },
    hero: {
      badge: 'Resource workspace',
      title: 'Add a useful link to the library.',
      description: 'Choose the resource lane, add the title, source URL, category, summary, and notes so the bookmark is easy to trust.',
    },
    formTitle: 'Resource details',
    submitLabel: 'Submit resource',
    successTitle: 'Resource submitted successfully.',
  },
  auth: {
    login: {
      metadataDescription: 'Login page for this site.',
      badge: 'Curator access',
      title: 'Welcome back to the library.',
      description: 'Login to submit resources, manage saved details, and keep useful links organized.',
      formTitle: 'Login',
      submitLabel: 'Continue',
      noAccount: 'No account matched these details. Create an account first, then login.',
      success: 'Login successful. Redirecting...',
      createCta: 'Create an account',
    },
    signup: {
      metadataDescription: 'Signup page for this site.',
      badge: 'Library access',
      title: 'Create an account and start adding resources.',
      description: 'Create an account to submit useful links, source notes, and collection-ready bookmarks.',
      formTitle: 'Create account',
      submitLabel: 'Create account',
      passwordShort: 'Use at least 4 characters for the password.',
      success: 'Account created successfully. Redirecting...',
      loginCta: 'Login',
    },
  },
  detailPages: {
    article: {
      relatedTitle: 'Related reads',
      fallbackTitle: 'Resource details',
    },
    listing: {
      relatedTitle: 'Related listings',
      fallbackTitle: 'Listing details',
    },
    image: {
      relatedTitle: 'Related visuals',
      fallbackTitle: 'Image details',
    },
    [identityTaskKey]: {
      relatedTitle: 'Related content',
      fallbackDescription: 'Identity details will appear here once available.',
      visitButton: 'Visit official site',
    },
  },
} as const
