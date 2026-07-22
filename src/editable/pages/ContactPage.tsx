'use client'

import { Mail, MapPin, Send, Sparkles } from 'lucide-react'
import { pagesContent } from '@/editable/content/pages.content'
import { EditableContactLeadForm } from '@/editable/components/EditableContactLeadForm'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { EditableReveal } from '@/editable/shell/EditableReveal'

const lanes = [
  { icon: Sparkles, title: 'Suggest a collection', body: 'Share a shelf idea, theme, or resource cluster that would make browsing more useful.' },
  { icon: Send, title: 'Submit a source note', body: 'Tell us about a link, domain, correction, or context that should be reflected in the library.' },
  { icon: Mail, title: 'Partnerships', body: 'Reach out about curated resource pages, editorial collaborations, or reference projects.' },
]

export default function ContactPage() {
  return (
    <EditableSiteShell>
      <main className="bg-[var(--slot4-page-bg)] text-[var(--slot4-page-text)]">
        <section className="mx-auto max-w-[var(--editable-container)] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <EditableReveal>
            <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
              <div>
                <p className="text-xs font-normal uppercase tracking-[0.24em] text-[var(--slot4-muted-text)]">{pagesContent.contact.eyebrow}</p>
                <h1 className="editable-display mt-5 text-[clamp(3.25rem,8vw,7rem)] font-light leading-[0.94]">{pagesContent.contact.title}</h1>
                <p className="mt-6 max-w-xl text-lg font-light leading-8 text-[var(--slot4-muted-text)]">{pagesContent.contact.description}</p>
                <div className="mt-10 grid gap-4">
                  {lanes.map((lane, index) => (
                    <EditableReveal key={lane.title} index={index}>
                      <div className="rounded-[var(--editable-radius)] border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)] p-5">
                        <lane.icon className="h-5 w-5 text-[var(--slot4-page-text)]" />
                        <h2 className="editable-display mt-4 text-2xl font-light">{lane.title}</h2>
                        <p className="mt-2 text-sm font-light leading-7 text-[var(--slot4-muted-text)]">{lane.body}</p>
                      </div>
                    </EditableReveal>
                  ))}
                </div>
              </div>

              <div className="rounded-[var(--editable-radius)] border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)] p-6 shadow-[0_24px_64px_rgba(5,5,5,0.08)] sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--slot4-accent)] text-[var(--slot4-dark-bg)]"><MapPin className="h-4 w-4" /></span>
                  <h2 className="editable-display text-3xl font-light">{pagesContent.contact.formTitle}</h2>
                </div>
                <EditableContactLeadForm />
              </div>
            </div>
          </EditableReveal>
        </section>
      </main>
    </EditableSiteShell>
  )
}
