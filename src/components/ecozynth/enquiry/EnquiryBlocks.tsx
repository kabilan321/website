import { CheckCircle2, MessageCircle, Phone, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

import { CONTACT } from '@/demo/config'

import { cn } from '../ui/cn'
import { Eyebrow } from '../ui/Eyebrow'
import { Steps } from '../blocks'

export type Highlight = { icon: LucideIcon; title: string; text: string }
export type Step = { title: string; text: string }

/** id of the form card, used by the "Apply now" buttons. */
export const FORM_ID = 'enquiry-form'

/**
 * Two-column layout for the dealer and bulk enquiry pages: intro and content on the left,
 * the form in a sticky card on the right. On phones the form comes right after the intro.
 */
export const EnquiryLayout = ({
  intro,
  form,
  children,
}: {
  intro: ReactNode
  form: ReactNode
  children: ReactNode
}) => (
  <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,27rem)] lg:gap-x-14 lg:gap-y-14">
    <div className="lg:col-start-1">{intro}</div>
    <aside
      className="scroll-mt-24 [scrollbar-width:thin] lg:sticky lg:top-24 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-h-[calc(100dvh-7rem)] lg:self-start lg:overflow-y-auto lg:overscroll-contain lg:rounded-[var(--radius-card)]"
      id={FORM_ID}
    >
      {form}
    </aside>
    <div className="flex flex-col gap-14 lg:col-start-1">{children}</div>
  </div>
)

/** Small green label above a section heading. */
const Label = ({ children }: { children: ReactNode }) => (
  <p>
    <Eyebrow>{children}</Eyebrow>
  </p>
)

export const BlockHeading = ({
  label,
  title,
  text,
}: {
  label: string
  title: string
  text?: string
}) => (
  <div className="mb-6">
    <Label>{label}</Label>
    <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">{title}</h2>
    {text ? <p className="mt-2 max-w-2xl text-muted">{text}</p> : null}
  </div>
)

/** Intro: big heading, one short paragraph, three key points and the two actions. */
export const EnquiryIntro = ({
  label,
  title,
  text,
  points,
  cta,
  whatsappText,
}: {
  label: string
  title: string
  text: string
  points: string[]
  cta: string
  whatsappText: string
}) => (
  <div>
    <Label>{label}</Label>
    <h2 className="mt-3 text-3xl leading-tight font-semibold sm:text-4xl">{title}</h2>
    <p className="mt-4 max-w-2xl text-lg text-muted">{text}</p>
    <ul className="mt-6 flex flex-wrap gap-2">
      {points.map((point) => (
        <li
          className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-1.5 text-[13px] font-medium"
          key={point}
        >
          <CheckCircle2 aria-hidden className="size-4 text-brand-green-dark" />
          {point}
        </li>
      ))}
    </ul>
    <div className="mt-7 flex flex-col gap-3 sm:flex-row">
      <a
        className="inline-flex min-h-12 items-center justify-center rounded-xl bg-brand-green-dark px-7 font-semibold text-surface hover:brightness-110 lg:hidden"
        href={`#${FORM_ID}`}
      >
        {cta}
      </a>
      <a
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-line px-6 font-semibold hover:bg-surface-alt"
        href={`${CONTACT.whatsappHref}?text=${encodeURIComponent(whatsappText)}`}
        rel="noopener noreferrer"
        target="_blank"
      >
        <MessageCircle aria-hidden className="size-5 text-brand-green-dark" />
        Chat on WhatsApp
      </a>
      <a
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-line px-6 font-semibold hover:bg-surface-alt"
        href={CONTACT.phoneHref}
      >
        <Phone aria-hidden className="size-5 text-brand-green-dark" />
        {CONTACT.phoneDisplay}
      </a>
    </div>
  </div>
)

/** Cards with an icon, a title and one line of text. */
export const HighlightGrid = ({ items, columns = 2 }: { items: Highlight[]; columns?: 2 | 3 }) => (
  <ul className={cn('grid gap-4 sm:grid-cols-2', columns === 3 && 'xl:grid-cols-3')}>
    {items.map(({ icon: Icon, title, text }) => (
      <li className="flex gap-4 rounded-2xl border border-line bg-surface p-5" key={title}>
        <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-green/15 text-brand-green-dark">
          <Icon aria-hidden className="size-6" />
        </span>
        <div>
          <h3 className="font-semibold">{title}</h3>
          <p className="mt-1 text-sm text-muted">{text}</p>
        </div>
      </li>
    ))}
  </ul>
)

/** Steps in the shared site style (see Steps in blocks.tsx). */
export const StepList = ({ steps, columns = 2 }: { steps: Step[]; columns?: 2 | 3 | 4 }) => (
  <Steps columns={columns} steps={steps} />
)

/** Simple two-column checklist. */
export const CheckGrid = ({ items }: { items: string[] }) => (
  <ul className="grid gap-3 sm:grid-cols-2">
    {items.map((item) => (
      <li className="flex gap-3" key={item}>
        <CheckCircle2 aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-green-dark" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
)

/** The form card on the right. */
export const FormCard = ({
  title,
  text,
  children,
}: {
  title: string
  text: string
  children: ReactNode
}) => (
  <div className="rounded-2xl border border-line bg-surface p-5 shadow-lg sm:p-7">
    <h2 className="text-xl font-semibold sm:text-2xl">{title}</h2>
    <p className="mt-1 mb-6 text-sm text-muted">{text}</p>
    {children}
  </div>
)
