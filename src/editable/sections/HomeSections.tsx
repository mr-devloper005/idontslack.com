import Link from 'next/link'
import { ArrowRight, Check, ExternalLink, Search, Sparkles } from 'lucide-react'
import type { SitePost } from '@/lib/site-connector'
import type { HomeTimeSection } from '@/lib/task-data'
import type { TaskKey } from '@/lib/site-config'
import { SITE_CONFIG } from '@/lib/site-config'
import { CATEGORY_OPTIONS } from '@/lib/categories'
import { pagesContent } from '@/editable/content/pages.content'
import { getEditableCategory, getEditableExcerpt, postHref } from '@/editable/cards/PostCards'
import { EditableReveal } from '@/editable/shell/EditableReveal'

type HomeSectionProps = {
  primaryTask: TaskKey
  primaryRoute: string
  posts: SitePost[]
  timeSections: HomeTimeSection[]
}

const container = 'mx-auto w-full max-w-[var(--editable-container)] px-4 sm:px-6 lg:px-8'

function dedupePosts(posts: SitePost[]) {
  const seen = new Set<string>()
  const out: SitePost[] = []
  for (const post of posts) {
    const key = post.slug || post.id || post.title
    if (!key || seen.has(key)) continue
    seen.add(key)
    out.push(post)
  }
  return out
}

function getContent(post?: SitePost | null) {
  return post?.content && typeof post.content === 'object' ? (post.content as Record<string, unknown>) : {}
}

function getField(post: SitePost | undefined, keys: string[]) {
  const content = getContent(post)
  for (const key of keys) {
    const value = content[key]
    if (typeof value === 'string' && value.trim()) return value.trim()
  }
  return ''
}

function cleanDomain(value: string) {
  return value.replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/$/, '')
}

const collections = CATEGORY_OPTIONS.slice(0, 6).map((item) => ({
  label: item.name,
  href: `/sbm?category=${item.slug}`,
}))

function ResourceCard({ post, href, index, large = false }: { post: SitePost; href: string; index: number; large?: boolean }) {
  const url = getField(post, ['website', 'url', 'link'])
  const domain = url ? cleanDomain(url) : 'saved resource'
  return (
    <Link
      href={href}
      className={`group flex min-h-full flex-col rounded-[var(--editable-radius)] border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)] p-5 transition duration-500 hover:-translate-y-1 hover:border-[var(--slot4-page-text)] hover:shadow-[0_24px_64px_rgba(5,5,5,0.14)] ${large ? 'lg:p-8' : ''}`}
    >
      <div className="flex items-center justify-between gap-4">
        <span className="rounded-full bg-[var(--slot4-accent)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--slot4-dark-bg)]">
          {getEditableCategory(post)}
        </span>
        <span className="text-xs font-light uppercase tracking-[0.18em] text-[var(--slot4-soft-muted-text)]">No. {String(index + 1).padStart(2, '0')}</span>
      </div>
      <h3 className={`editable-display mt-8 font-light leading-[1.08] text-[var(--slot4-page-text)] ${large ? 'text-4xl sm:text-5xl' : 'text-2xl'}`}>{post.title}</h3>
      <p className="mt-4 line-clamp-3 text-sm font-light leading-7 text-[var(--slot4-muted-text)]">{getEditableExcerpt(post, large ? 220 : 130)}</p>
      <div className="mt-auto flex items-end justify-between gap-4 pt-8">
        <span className="min-w-0 truncate text-xs font-normal uppercase tracking-[0.16em] text-[var(--slot4-muted-text)]">{domain}</span>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--editable-border)] transition duration-300 group-hover:border-[var(--slot4-page-text)] group-hover:bg-[var(--slot4-page-text)] group-hover:text-[var(--slot4-on-accent)]">
          <ArrowRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  )
}

export function EditableHomeHero({ primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = dedupePosts([...posts, ...timeSections.flatMap((section) => section.posts)])
  const featured = pool[0]
  const secondary = pool.slice(1, 4)
  const domain = featured ? cleanDomain(getField(featured, ['website', 'url', 'link']) || SITE_CONFIG.domain || SITE_CONFIG.name) : SITE_CONFIG.domain

  return (
    <section className="relative overflow-hidden border-b border-[var(--editable-border)] bg-[var(--slot4-page-bg)]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[linear-gradient(180deg,var(--slot4-surface-bg),transparent)]" />
      <div className={`${container} relative py-10 sm:py-14 lg:py-18`}>
        <EditableReveal>
          <div className="grid gap-4 lg:grid-cols-[minmax(0,1.05fr)_minmax(360px,0.68fr)] lg:items-stretch">
            <div className="rounded-[var(--editable-radius)] bg-[var(--slot4-dark-bg)] p-6 text-[var(--slot4-dark-text)] sm:p-8 lg:min-h-[620px] lg:p-10">
              <div className="flex h-full flex-col">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
                  <span className="text-xs font-normal uppercase tracking-[0.24em] text-white/45">{pagesContent.home.hero.badge}</span>
                  <span className="rounded-full border border-white/10 px-3 py-1 text-[10px] font-normal uppercase tracking-[0.18em] text-white/45">{SITE_CONFIG.name}</span>
                </div>
                <div className="py-12 sm:py-16 lg:py-20">
                  <h1 className="editable-display max-w-5xl text-[clamp(3.8rem,10vw,9.5rem)] font-light leading-[0.88]">
                    {pagesContent.home.hero.title[0]}<br />{pagesContent.home.hero.title[1]}
                  </h1>
                  <p className="mt-8 max-w-2xl text-lg font-light leading-8 text-white/62">{pagesContent.home.hero.description}</p>
                </div>
                <div className="mt-auto grid gap-3 sm:grid-cols-[1fr_auto] sm:items-center">
                  <form action="/search" className="flex min-h-14 items-center gap-3 rounded-full border border-white/10 bg-white/[0.05] px-5">
                    <Search className="h-4 w-4 shrink-0 text-[var(--slot4-accent)]" />
                    <input name="q" placeholder={pagesContent.home.hero.searchPlaceholder} className="min-w-0 flex-1 bg-transparent text-sm font-light text-white outline-none placeholder:text-white/35" />
                  </form>
                  <Link href={primaryRoute} className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-[var(--slot4-accent)] px-6 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--slot4-dark-bg)] transition duration-300 hover:-translate-y-0.5 hover:bg-white">
                    Explore <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="grid gap-4">
              <div className="rounded-[var(--editable-radius)] border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)] p-6">
                <p className="text-xs font-normal uppercase tracking-[0.22em] text-[var(--slot4-muted-text)]">{pagesContent.home.hero.featureCardBadge}</p>
                <h2 className="editable-display mt-8 text-4xl font-light leading-tight">{featured?.title || pagesContent.home.hero.featureCardTitle}</h2>
                <p className="mt-5 line-clamp-4 text-sm font-light leading-7 text-[var(--slot4-muted-text)]">
                  {featured ? getEditableExcerpt(featured, 180) : pagesContent.home.hero.featureCardDescription}
                </p>
                <div className="mt-8 flex items-center justify-between gap-4 border-t border-[var(--editable-border)] pt-5">
                  <span className="min-w-0 truncate text-xs font-normal uppercase tracking-[0.16em] text-[var(--slot4-muted-text)]">{domain}</span>
                  {featured ? (
                    <Link href={postHref('sbm', featured, primaryRoute)} className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--slot4-page-text)] text-[var(--slot4-on-accent)] transition hover:-translate-y-0.5 hover:bg-[var(--slot4-accent)] hover:text-[var(--slot4-dark-bg)]" aria-label="Open featured item">
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  ) : null}
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                <div className="rounded-[var(--editable-radius)] border border-[var(--editable-border)] bg-[var(--slot4-accent)] p-6 text-[var(--slot4-dark-bg)]">
                  <p className="text-xs font-normal uppercase tracking-[0.22em] opacity-60">Archive count</p>
                  <p className="editable-display mt-8 text-5xl font-light leading-none">{pool.length || 0}</p>
                  <p className="mt-4 text-sm font-light leading-7 opacity-70">Items available for broad discovery.</p>
                </div>
                <div className="rounded-[var(--editable-radius)] border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)] p-6">
                  <p className="text-xs font-normal uppercase tracking-[0.22em] text-[var(--slot4-muted-text)]">Recent signals</p>
                  <div className="mt-5 grid gap-3">
                    {(secondary.length ? secondary : pool.slice(0, 3)).map((post, index) => (
                      <Link key={post.id || post.slug || index} href={postHref('sbm', post, primaryRoute)} className="group flex items-center justify-between gap-4 border-b border-[var(--editable-border)] pb-3 last:border-0 last:pb-0">
                        <span className="line-clamp-1 text-sm font-light text-[var(--slot4-page-text)]">{post.title}</span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[var(--slot4-muted-text)] transition group-hover:translate-x-1 group-hover:text-[var(--slot4-page-text)]" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </EditableReveal>
      </div>
    </section>
  )
}

export function EditableStoryRail(_props: HomeSectionProps) {
  return (
    <section className="overflow-hidden border-b border-[var(--editable-border)] bg-[var(--slot4-surface-bg)] py-6">
      <div className="flex w-max animate-[editable-marquee_28s_linear_infinite] gap-4 px-4">
        {[...collections, ...collections].map((item, index) => (
          <Link key={`${item.href}-${index}`} href={item.href} className="rounded-full border border-[var(--editable-border)] bg-[var(--slot4-page-bg)] px-6 py-3 text-sm font-light uppercase tracking-[0.18em] transition hover:border-[var(--slot4-page-text)]">
            {item.label}
          </Link>
        ))}
      </div>
    </section>
  )
}

export function EditableMagazineSplit({ primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = dedupePosts([...posts, ...timeSections.flatMap((section) => section.posts)]).slice(0, 6)
  if (!pool.length) return null
  return (
    <section className="bg-[var(--slot4-page-bg)]">
      <div className={`${container} py-16 sm:py-20 lg:py-28`}>
        <EditableReveal>
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div className="lg:sticky lg:top-28">
              <p className="text-xs font-normal uppercase tracking-[0.24em] text-[var(--slot4-muted-text)]">Why this library works</p>
              <h2 className="editable-display mt-5 text-[clamp(3rem,7vw,6rem)] font-light leading-[0.96]">Useful links need context.</h2>
            </div>
            <div className="grid gap-4">
              {[
                'Every resource is arranged around collections, not a generic feed.',
                'Source domains stay visible so visitors know what they are opening.',
                'The browsing rhythm favors scanning, saving, and deeper reading.',
              ].map((item, index) => (
                <EditableReveal key={item} index={index}>
                  <div className="grid gap-5 rounded-[var(--editable-radius)] border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)] p-6 sm:grid-cols-[auto_1fr]">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--slot4-accent)] text-[var(--slot4-dark-bg)]"><Check className="h-5 w-5" /></span>
                    <p className="text-2xl font-light leading-snug text-[var(--slot4-page-text)]">{item}</p>
                  </div>
                </EditableReveal>
              ))}
            </div>
          </div>
        </EditableReveal>

        <div className="mt-16 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {pool.map((post, index) => (
            <EditableReveal key={post.id || post.slug} index={index}>
              <ResourceCard post={post} href={postHref('sbm', post, primaryRoute)} index={index} />
            </EditableReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function EditableTimeCollections({ primaryRoute, posts, timeSections }: HomeSectionProps) {
  const sections = timeSections.length
    ? timeSections
    : ([
        { key: 'spotlight', posts: posts.slice(0, 8), href: primaryRoute },
        { key: 'browse', posts: posts.slice(8, 16), href: primaryRoute },
        { key: 'index', posts: posts.slice(16, 24), href: primaryRoute },
      ] as Pick<HomeTimeSection, 'key' | 'posts' | 'href'>[])

  const visible = sections.filter((section) => section.posts.length)
  if (!visible.length) return null

  return (
    <>
      <section className="bg-[var(--slot4-dark-bg)] text-[var(--slot4-dark-text)]">
        <div className={`${container} py-16 sm:py-20 lg:py-28`}>
          <EditableReveal>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-normal uppercase tracking-[0.24em] text-white/45">Collections</p>
                <h2 className="editable-display mt-4 text-[clamp(3rem,7vw,6rem)] font-light leading-[0.96]">Browse by shelf.</h2>
              </div>
              <Link href={primaryRoute} className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white/70 transition hover:border-[var(--slot4-accent)] hover:text-[var(--slot4-accent)]">
                All resources <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </EditableReveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {collections.map((item, index) => (
              <EditableReveal key={item.href} index={index}>
                <Link href={item.href} className="group block rounded-[var(--editable-radius)] border border-white/10 bg-white/[0.03] p-6 transition duration-500 hover:-translate-y-1 hover:border-[var(--slot4-accent)]">
                  <p className="text-xs font-light uppercase tracking-[0.22em] text-white/40">Collection</p>
                  <h3 className="editable-display mt-8 text-4xl font-light">{item.label}</h3>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-light text-[var(--slot4-accent)]">Open shelf <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
                </Link>
              </EditableReveal>
            ))}
          </div>
        </div>
      </section>

      {visible.slice(0, 3).map((section, sectionIndex) => (
        <section key={section.key} className={sectionIndex % 2 === 0 ? 'bg-[var(--slot4-surface-bg)]' : 'bg-[var(--slot4-page-bg)]'}>
          <div className={`${container} py-16 sm:py-20`}>
            <EditableReveal>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-normal uppercase tracking-[0.24em] text-[var(--slot4-muted-text)]">{section.key === 'spotlight' ? 'Fresh picks' : section.key === 'browse' ? 'Recently useful' : 'Deep cuts'}</p>
                  <h2 className="editable-display mt-3 text-4xl font-light leading-tight sm:text-5xl">{section.key === 'spotlight' ? 'New resources this week.' : section.key === 'browse' ? 'Recently added references.' : 'Evergreen finds.'}</h2>
                </div>
                <Link href={section.href || primaryRoute} className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--editable-border)] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] transition hover:border-[var(--slot4-page-text)]">
                  View shelf <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </EditableReveal>
            <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {section.posts.slice(0, 8).map((post, index) => (
                <EditableReveal key={post.id || post.slug} index={index}>
                  <ResourceCard post={post} href={postHref('sbm', post, primaryRoute)} index={index} />
                </EditableReveal>
              ))}
            </div>
          </div>
        </section>
      ))}
    </>
  )
}

export function EditableHomeCta() {
  const faqs = [
    ['What gets added here?', 'Useful references, tools, libraries, reading lists, and resource pages with enough context to make them worth opening.'],
    ['Can I search across collections?', 'Yes. Search is built around resource titles, summaries, categories, tags, and source metadata.'],
    ['How do I suggest a resource?', 'Sign in, open the create workspace, and submit a bookmark with a clear title, source URL, category, and notes.'],
  ]
  return (
    <>
      <section className="bg-[var(--slot4-page-bg)]">
        <div className={`${container} py-16 sm:py-20`}>
          <EditableReveal>
            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="text-xs font-normal uppercase tracking-[0.24em] text-[var(--slot4-muted-text)]">FAQ</p>
                <h2 className="editable-display mt-4 text-5xl font-light leading-tight">Before you browse.</h2>
              </div>
              <div className="grid gap-3">
                {faqs.map(([question, answer], index) => (
                  <EditableReveal key={question} index={index}>
                    <details className="group rounded-[var(--editable-radius)] border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)] p-5">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-light">
                        {question}
                        <Sparkles className="h-4 w-4 text-[var(--slot4-muted-text)] transition group-open:rotate-45" />
                      </summary>
                      <p className="mt-4 text-sm font-light leading-7 text-[var(--slot4-muted-text)]">{answer}</p>
                    </details>
                  </EditableReveal>
                ))}
              </div>
            </div>
          </EditableReveal>
        </div>
      </section>
      <section className="overflow-hidden bg-[var(--slot4-dark-bg)] text-[var(--slot4-dark-text)]">
        <div className={`${container} py-16 sm:py-20`}>
          <EditableReveal>
            <div className="grid gap-4 md:grid-cols-4">
              {['L', 'I', 'B', 'R'].map((letter) => (
                <div key={letter} className="flex aspect-square items-center justify-center rounded-[var(--editable-radius)] border border-white/10 bg-white/[0.03] text-[clamp(5rem,12vw,10rem)] font-light leading-none text-white/90">
                  {letter}
                </div>
              ))}
            </div>
            <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="editable-display max-w-4xl text-[clamp(3rem,8vw,7rem)] font-light leading-[0.92]">Save the next useful thing.</h2>
              <Link href="/create" className="inline-flex w-fit items-center gap-2 rounded-full bg-[var(--slot4-accent)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--slot4-dark-bg)] transition hover:-translate-y-0.5">
                Add resource <ExternalLink className="h-4 w-4" />
              </Link>
            </div>
          </EditableReveal>
        </div>
      </section>
    </>
  )
}
