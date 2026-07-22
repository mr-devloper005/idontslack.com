'use client'

import Link from 'next/link'
import { SITE_CONFIG } from '@/lib/site-config'
import { globalContent } from '@/editable/content/global.content'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'



export function EditableFooter() {
  const year = new Date().getFullYear()
  const { session, logout } = useEditableLocalAuthSession()

  return (
    <footer className="bg-[var(--editable-footer-bg)] text-[var(--editable-footer-text)]">
      <div className="mx-auto max-w-[var(--editable-container)] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-white/10 pb-12 lg:grid-cols-[1.3fr_0.8fr_0.8fr_0.8fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5">
                <img src="/favicon.png?v=20260413" alt={SITE_CONFIG.name} className="h-10 w-10 object-contain" />
              </span>
              <span className="editable-display text-xl font-light">{SITE_CONFIG.name}</span>
            </Link>
            <p className="mt-5 max-w-md text-sm font-light leading-7 text-white/60">{globalContent.footer.description}</p>
          </div>

        

          <div>
            <h3 className="text-[11px] font-normal uppercase tracking-[0.24em] text-white/40">Site</h3>
            <div className="mt-5 grid gap-3">
              {[['About', '/about'], ['Contact', '/contact'], ['Search', '/search']].map(([label, href]) => (
                <Link key={href} href={href} className="text-sm font-light text-white/70 transition hover:text-[var(--slot4-accent)]">{label}</Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-[11px] font-normal uppercase tracking-[0.24em] text-white/40">Account</h3>
            <div className="mt-5 grid gap-3">
              {(session ? [['Create', '/create']] : [['Login', '/login'], ['Sign up', '/signup']]).map(([label, href]) => (
                <Link key={href} href={href} className="text-sm font-light text-white/70 transition hover:text-[var(--slot4-accent)]">{label}</Link>
              ))}
              {session ? <button type="button" onClick={logout} className="text-left text-sm font-light text-white/70 transition hover:text-[var(--slot4-accent)]">Logout</button> : null}
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-6 text-xs font-light uppercase tracking-[0.18em] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {SITE_CONFIG.name}. All rights reserved.</p>
          <p>{globalContent.footer.bottomNote}</p>
        </div>
      </div>
    </footer>
  )
}
