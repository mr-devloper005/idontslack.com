import { SITE_CONFIG } from '@/lib/site-config'
import { pagesContent } from '@/editable/content/pages.content'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { EditableReveal } from '@/editable/shell/EditableReveal'

export default function AboutPage() {
  return (
    <EditableSiteShell>
      <main className="bg-[var(--slot4-page-bg)] text-[var(--slot4-page-text)]">
        <section className="mx-auto max-w-[var(--editable-container)] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <EditableReveal>
            <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
              <div>
                <p className="text-xs font-normal uppercase tracking-[0.24em] text-[var(--slot4-muted-text)]">{pagesContent.about.badge}</p>
                <h1 className="editable-display mt-5 text-[clamp(3.5rem,9vw,8rem)] font-light leading-[0.92]">About {SITE_CONFIG.name}</h1>
              </div>
              <p className="max-w-xl text-lg font-light leading-8 text-[var(--slot4-muted-text)]">{pagesContent.about.description}</p>
            </div>
          </EditableReveal>

          <div className="mt-14 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
            <EditableReveal index={1}>
              <article className="h-full rounded-[var(--editable-radius)] bg-[var(--slot4-dark-bg)] p-8 text-[var(--slot4-dark-text)] lg:p-10">
                <p className="text-xs font-normal uppercase tracking-[0.22em] text-white/40">Library note</p>
                <div className="mt-12 space-y-5 text-xl font-light leading-9 text-white/72">
                  {pagesContent.about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
              </article>
            </EditableReveal>

            <div className="grid gap-5">
              {pagesContent.about.values.map((value, index) => (
                <EditableReveal key={value.title} index={index + 2}>
                  <div className="rounded-[var(--editable-radius)] border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)] p-6 transition duration-500 hover:-translate-y-1 hover:border-[var(--slot4-page-text)]">
                    <h2 className="editable-display text-3xl font-light">{value.title}</h2>
                    <p className="mt-4 text-sm font-light leading-7 text-[var(--slot4-muted-text)]">{value.description}</p>
                  </div>
                </EditableReveal>
              ))}
            </div>
          </div>
        </section>
      </main>
    </EditableSiteShell>
  )
}
