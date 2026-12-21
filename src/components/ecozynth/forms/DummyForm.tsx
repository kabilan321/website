'use client'

import { CheckCircle2, MessageCircle, Phone } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

import { indiaStates } from '@/demo/data/india-states'
import { CALLBACK_TIME, CONTACT } from '@/demo/config'
import { makeReference } from '@/demo/format'
import { submitLead, type LeadDetail, type LeadFormType } from '@/lib/leads'
import { loginWithEmail, loginWithPhone, registerUser } from '@/demo/state/auth'
import { clearCart } from '@/demo/state/cart'
import {
  email,
  gstin,
  minLength,
  mobile,
  notInFuture,
  notInPast,
  notSunday,
  numeric,
  pincode,
  required,
  type FieldValue,
  type Validator,
} from '@/demo/validation'

import { track } from '../chat/analytics'
import { getTracking } from '../tracking'

import { ButtonLink } from '../ui/Button'
import { Card } from '../ui/layout'
import { cn } from '../ui/cn'
import {
  CheckboxField,
  CheckboxGroup,
  DateField,
  FileField,
  FormError,
  RadioGroup,
  SelectField,
  SubmitButton,
  TextareaField,
  TextField,
} from './Fields'
import { useDemoForm } from './useDemoForm'

export type DummyFieldType =
  | 'text'
  | 'name'
  | 'email'
  | 'phone'
  | 'pincode'
  | 'gstin'
  | 'password'
  | 'select'
  | 'state'
  | 'radio'
  | 'checkboxes'
  | 'checkbox'
  | 'textarea'
  | 'date'
  | 'file'

export type DummyField = {
  name: string
  label: string
  type: DummyFieldType
  required?: boolean
  options?: string[]
  /** Spans both columns on wider screens. */
  full?: boolean
  hint?: string
  defaultValue?: string
  /**
   * Extra check: 'visitDate' (not past, not Sunday), 'pastDate' (not in the future),
   * 'number' (digits only), 'longText' (at least 10 characters).
   */
  check?: 'visitDate' | 'pastDate' | 'number' | 'longText'
}

/** Website forms that save a lead in the admin (collection → lead type). */
const LEAD_TYPE: Record<string, LeadFormType> = {
  'solar-leads': 'solar_quote',
  'contact-messages': 'contact',
  'water-test-requests': 'water_test',
  'dealer-applications': 'dealer',
  'bulk-enquiries': 'bulk',
  'warranty-registrations': 'warranty',
  'service-requests': 'service',
  'newsletter-subscribers': 'newsletter',
}

const CONSENT_FIELD: DummyField = {
  name: 'consent',
  label: 'I agree that Ecozynth may contact me by call or WhatsApp about this request.',
  type: 'checkbox',
  required: true,
}
const NEWSLETTER_CONSENT: DummyField = {
  name: 'consent',
  label: 'I agree to receive tips and offers from Ecozynth by email.',
  type: 'checkbox',
  required: true,
}

/** What happens after a successful submit (functions can't be passed from server pages). */
export type DummyFormAction = 'none' | 'login-phone' | 'login-email' | 'register' | 'checkout'

const initialFor = (field: DummyField): FieldValue => {
  if (field.type === 'checkboxes') return []
  if (field.type === 'checkbox') return false
  if (field.type === 'file') return null
  return field.defaultValue ?? ''
}

const textOf = (values: Record<string, FieldValue>, ...names: string[]): string | null => {
  for (const name of names) {
    const v = values[name]
    if (typeof v === 'string' && v.trim()) return v.trim()
  }
  return null
}

const divisionOf = (
  type: LeadFormType,
  values: Record<string, FieldValue>,
): 'aqua' | 'solar' | 'both' | null => {
  if (type === 'solar_quote') return 'solar'
  if (type === 'water_test') return 'aqua'
  const pick = textOf(values, 'interest', 'requirement')?.toLowerCase()
  return pick === 'aqua' || pick === 'solar' || pick === 'both' ? pick : null
}

/** Every answer with its label, so the admin can show it without code changes. */
const detailsOf = (
  fields: DummyField[],
  values: Record<string, FieldValue>,
): Record<string, LeadDetail> => {
  const out: Record<string, LeadDetail> = {}
  for (const f of fields) {
    if (f.name === 'consent') continue
    const v = values[f.name]
    if (v instanceof File)
      out[f.name] = { label: f.label, value: `${v.name} (customer will send it on WhatsApp)` }
    else if (Array.isArray(v)) {
      if (v.length) out[f.name] = { label: f.label, value: v.join(', ') }
    } else if (typeof v === 'string' && v.trim())
      out[f.name] = { label: f.label, value: v.trim().slice(0, 1000) }
    else if (typeof v === 'boolean' && f.type === 'checkbox')
      out[f.name] = { label: f.label, value: v ? 'Yes' : 'No' }
  }
  return out
}

const rulesFor = (field: DummyField): Validator[] => {
  const rules: Validator[] = field.required ? [required()] : []
  if (field.type === 'email') rules.push(email())
  if (field.type === 'phone') rules.push(mobile())
  if (field.type === 'pincode') rules.push(pincode())
  if (field.type === 'gstin') rules.push(gstin())
  if (field.check === 'visitDate') rules.push(notInPast(), notSunday())
  if (field.check === 'pastDate') rules.push(notInFuture())
  if (field.check === 'number') rules.push(numeric())
  if (field.check === 'longText') rules.push(minLength(10, 'Please write at least 10 characters'))
  return rules
}

/**
 * Config-driven form: renders fields from a list and checks them.
 * Lead forms (collection in LEAD_TYPE) are saved in the admin and show the real
 * reference, or an honest error with WhatsApp/Call. Other forms (login,
 * checkout) are still demo only.
 */
export const DummyForm = ({
  fields,
  submitLabel = 'Submit',
  successTitle = 'Thank you! We have received your request.',
  successText = `Thank you. Our team will call you ${CALLBACK_TIME}.`,
  referencePrefix,
  collection,
  action = 'none',
  successHref,
  productHandle,
  className,
}: {
  fields: DummyField[]
  submitLabel?: string
  successTitle?: string
  successText?: string
  /** e.g. "CT" → reference "CT-482913". */
  referencePrefix?: string
  /** Where the form saves. Lead collections (see LEAD_TYPE) create a lead in the admin. */
  collection?: string
  /** Product the enquiry is about (Medusa handle), saved on the lead. */
  productHandle?: string
  action?: DummyFormAction
  /** Navigate here after success instead of showing the success panel. */
  successHref?: string
  className?: string
}) => {
  const router = useRouter()
  const [reference, setReference] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [fileSent, setFileSent] = useState(false)
  const [honeypot, setHoneypot] = useState('')
  const [startedAt, setStartedAt] = useState(() => Date.now())

  const leadType = collection ? LEAD_TYPE[collection] : undefined
  const allFields =
    leadType && !fields.some((f) => f.name === 'consent')
      ? [...fields, leadType === 'newsletter' ? NEWSLETTER_CONSENT : CONSENT_FIELD]
      : fields

  const form = useDemoForm({
    initialValues: Object.fromEntries(allFields.map((f) => [f.name, initialFor(f)])) as Record<
      string,
      FieldValue
    >,
    rules: Object.fromEntries(allFields.map((f) => [f.name, rulesFor(f)])),
    simulate: !leadType,
  })

  const sendLead = async (type: LeadFormType, values: Record<string, FieldValue>) => {
    setError(null)
    const bill = textOf(values, 'bill')
    const res = await submitLead({
      type,
      division: divisionOf(type, values),
      name: textOf(values, 'name', 'contact'),
      phone: textOf(values, 'phone'),
      email: textOf(values, 'email'),
      city: textOf(values, 'city', 'location'),
      state: textOf(values, 'state'),
      pincode: textOf(values, 'pincode'),
      address: textOf(values, 'address'),
      message: textOf(values, 'message', 'issue'),
      product_handle: productHandle ?? null,
      monthly_bill: bill ? Number(bill.replace(/,/g, '')) : null,
      preferred_date: textOf(values, 'date'),
      preferred_slot: textOf(values, 'slot'),
      consent: values.consent === true,
      details: detailsOf(fields, values),
      tracking: getTracking(),
      company_website: honeypot,
      started_at: startedAt,
    })
    if (!res.ok) {
      setError(res.message)
      return
    }
    track('form_lead_submitted', { type, reference: res.data.reference })
    setFileSent(fields.some((f) => values[f.name] instanceof File))
    setReference(res.data.reference)
  }

  const onValid = async (values: Record<string, FieldValue>) => {
    if (leadType) return sendLead(leadType, values)
    const text = (name: string) =>
      typeof values[name] === 'string' ? (values[name] as string) : ''

    if (action === 'login-phone') loginWithPhone(text('phone'))
    if (action === 'login-email') loginWithEmail(text('email'))
    if (action === 'register')
      registerUser({ name: text('name'), phone: text('phone'), email: text('email') })
    if (action === 'checkout') clearCart()

    if (successHref) {
      router.push(successHref)
      return
    }
    setReference(referencePrefix ? makeReference(referencePrefix) : '')
  }

  if (reference !== null) {
    return (
      <Card className={cn('flex flex-col items-start gap-3 p-6', className)} role="status">
        <CheckCircle2 aria-hidden className="size-10 text-success" />
        <h2 className="text-xl font-semibold">{successTitle}</h2>
        {reference ? (
          <p>
            Reference number: <strong className="font-mono">{reference}</strong>
          </p>
        ) : null}
        <p className="text-muted">{successText}</p>
        {fileSent ? (
          <p className="text-sm">
            Please send your file to us on{' '}
            <a
              className="text-brand-green-dark underline"
              href={`${CONTACT.whatsappHref}?text=${encodeURIComponent(`Hi Ecozynth, here is the file for my request ${reference}.`)}`}
              rel="noopener noreferrer"
              target="_blank"
            >
              WhatsApp
            </a>{' '}
            with your reference number.
          </p>
        ) : null}
        <div className="mt-2 flex flex-wrap gap-3">
          <ButtonLink href="/">Back to home</ButtonLink>
          <button
            className="min-h-11 px-2 text-brand-green-dark underline"
            onClick={() => {
              setReference(null)
              setError(null)
              setStartedAt(Date.now())
              form.reset()
            }}
            type="button"
          >
            Submit another
          </button>
        </div>
      </Card>
    )
  }

  return (
    <form
      className={cn('grid grid-cols-1 gap-4 sm:grid-cols-2', className)}
      id={form.formId}
      noValidate
      onSubmit={form.handleSubmit(onValid)}
    >
      {leadType ? (
        // Honeypot: hidden from people, bots tend to fill it. Must stay empty.
        <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label>
            Company website
            <input
              autoComplete="off"
              name="company_website"
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex={-1}
              type="text"
              value={honeypot}
            />
          </label>
        </div>
      ) : null}
      {allFields.map((field) => {
        const props = form.field(field.name)
        const common = {
          className: cn(field.full && 'sm:col-span-full'),
          hint: field.hint,
          label: field.label,
          name: field.name,
          required: field.required,
        }
        const str = typeof props.value === 'string' ? props.value : ''
        const onText = (value: string) => props.onChange(value)

        switch (field.type) {
          case 'select':
          case 'state':
            return (
              <SelectField
                {...common}
                error={props.error}
                key={field.name}
                onBlur={props.onBlur}
                onChange={onText}
                options={field.type === 'state' ? indiaStates : (field.options ?? [])}
                value={str}
              />
            )
          case 'radio':
            return (
              <RadioGroup
                {...common}
                className={cn('sm:col-span-full', common.className)}
                columns={2}
                error={props.error}
                key={field.name}
                onBlur={props.onBlur}
                onChange={onText}
                options={(field.options ?? []).map((o) => ({ value: o, label: o }))}
                value={str}
                variant="cards"
              />
            )
          case 'checkboxes':
            return (
              <CheckboxGroup
                {...common}
                className={cn('sm:col-span-full', common.className)}
                error={props.error}
                key={field.name}
                onBlur={props.onBlur}
                onChange={(value) => props.onChange(value)}
                options={field.options ?? []}
                value={Array.isArray(props.value) ? props.value : []}
              />
            )
          case 'checkbox':
            return (
              <CheckboxField
                className="sm:col-span-full"
                checked={props.value === true}
                error={props.error}
                key={field.name}
                label={field.label}
                name={field.name}
                onBlur={props.onBlur}
                onChange={(checked) => props.onChange(checked)}
              />
            )
          case 'textarea':
            return (
              <TextareaField
                {...common}
                className="sm:col-span-full"
                error={props.error}
                key={field.name}
                onBlur={props.onBlur}
                onChange={onText}
                value={str}
              />
            )
          case 'date':
            return (
              <DateField
                {...common}
                error={props.error}
                key={field.name}
                onBlur={props.onBlur}
                onChange={onText}
                value={str}
              />
            )
          case 'file':
            return (
              <FileField
                {...common}
                accept=".pdf,.jpg,.jpeg,.png"
                error={props.error}
                key={field.name}
                onBlur={props.onBlur}
                onChange={(file) => props.onChange(file)}
                value={props.value instanceof File ? props.value : null}
              />
            )
          default: {
            const typeProps =
              field.type === 'email'
                ? { type: 'email' as const, autoComplete: 'email' }
                : field.type === 'phone'
                  ? {
                      type: 'tel' as const,
                      inputMode: 'numeric' as const,
                      autoComplete: 'tel-national',
                      maxLength: 10,
                      prefix: '+91',
                    }
                  : field.type === 'pincode'
                    ? {
                        type: 'tel' as const,
                        inputMode: 'numeric' as const,
                        autoComplete: 'postal-code',
                        maxLength: 6,
                      }
                    : field.type === 'password'
                      ? { type: 'password' as const, autoComplete: 'current-password' }
                      : field.type === 'name'
                        ? { autoComplete: 'name' }
                        : {}
            return (
              <TextField
                {...common}
                {...typeProps}
                error={props.error}
                key={field.name}
                onBlur={props.onBlur}
                onChange={onText}
                value={str}
              />
            )
          }
        }
      })}
      {error ? (
        <div aria-live="assertive" className="flex flex-col gap-3 sm:col-span-full">
          <FormError message={error} />
          <div className="flex flex-wrap gap-3">
            <a
              className="inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-ui)] border border-line px-4 text-sm font-medium hover:bg-surface-hover"
              href={CONTACT.whatsappHref}
              rel="noopener noreferrer"
              target="_blank"
            >
              <MessageCircle aria-hidden className="size-4" /> WhatsApp us
            </a>
            <a
              className="inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-ui)] border border-line px-4 text-sm font-medium hover:bg-surface-hover"
              href={CONTACT.phoneHref}
            >
              <Phone aria-hidden className="size-4" /> Call {CONTACT.phoneDisplay}
            </a>
          </div>
        </div>
      ) : null}
      <div className="sm:col-span-full">
        <SubmitButton loading={form.submitting}>{submitLabel}</SubmitButton>
        {leadType ? (
          <p className="mt-2 text-sm text-muted">
            We use your details only to answer this request.{' '}
            <Link className="underline" href="/policies/privacy-policy">
              Privacy policy
            </Link>
          </p>
        ) : null}
      </div>
    </form>
  )
}
