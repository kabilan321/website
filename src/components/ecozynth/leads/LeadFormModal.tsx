'use client'

import * as Dialog from '@radix-ui/react-dialog'
import { Droplets, Sun, X } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

import { formatNumber } from '@/demo/format'

import { DummyForm, type DummyField } from '../forms/DummyForm'
import { cn } from '../ui/cn'
import { OPEN_LEAD_FORM_EVENT, type LeadFormRequest } from './events'
import { CALLBACK_TIME } from '@/demo/config'

const SLOTS = ['9–12 am', '12–3 pm', '3–6 pm']

const surveyFields = (request: LeadFormRequest): DummyField[] => [
  { name: 'name', label: 'Full name', type: 'name', required: true },
  { name: 'phone', label: 'Mobile number', type: 'phone', required: true },
  {
    name: 'propertyType',
    label: 'Property type',
    type: 'radio',
    required: true,
    options: ['Home', 'Business'],
  },
  {
    name: 'bill',
    label: 'Monthly bill (₹)',
    type: 'text',
    required: true,
    check: 'number',
    defaultValue: request.bill ? String(Math.round(request.bill)) : '',
  },
  ...(request.kw
    ? [
        {
          name: 'interest',
          label: 'System interest',
          type: 'text' as const,
          defaultValue: `About ${formatNumber(request.kw)} kW rooftop system (from the calculator)`,
          full: true,
        },
      ]
    : []),
  { name: 'pincode', label: 'Pincode', type: 'pincode', required: true },
  { name: 'city', label: 'City', type: 'text', required: true, defaultValue: 'Bengaluru' },
  {
    name: 'roofType',
    label: 'Roof type',
    type: 'select',
    options: ['RCC', 'Metal sheet', 'Tiled', 'Other'],
    required: true,
  },
  {
    name: 'date',
    label: 'Preferred survey date',
    type: 'date',
    required: true,
    check: 'visitDate',
  },
  { name: 'slot', label: 'Time slot', type: 'select', options: SLOTS, required: true },
  {
    name: 'consent',
    label: 'I agree to be contacted about my enquiry',
    type: 'checkbox',
    required: true,
  },
]

const waterTestFields: DummyField[] = [
  { name: 'name', label: 'Full name', type: 'name', required: true },
  { name: 'phone', label: 'Mobile number', type: 'phone', required: true },
  { name: 'pincode', label: 'Pincode', type: 'pincode', required: true },
  { name: 'city', label: 'City', type: 'text', required: true, defaultValue: 'Bengaluru' },
  {
    name: 'source',
    label: 'Water source',
    type: 'radio',
    required: true,
    options: ['Borewell', 'Municipal', 'Tanker', 'Mixed'],
  },
  {
    name: 'problems',
    label: 'Problems you notice',
    type: 'checkboxes',
    options: [
      'Hair fall',
      'Dry skin',
      'White scaling',
      'Stains',
      'Bad taste/smell',
      'Appliance damage',
    ],
  },
  { name: 'date', label: 'Preferred date', type: 'date', required: true, check: 'visitDate' },
  { name: 'slot', label: 'Time slot', type: 'select', options: SLOTS, required: true },
  {
    name: 'consent',
    label: 'I agree to be contacted about my enquiry',
    type: 'checkbox',
    required: true,
  },
]

const COPY = {
  survey: {
    title: 'Book a free site survey',
    text: 'Our engineer checks your roof, shade and wiring, then gives you an exact quote. Free, with no obligation.',
    icon: Sun,
    tone: 'bg-solar/15 text-solar',
  },
  'water-test': {
    title: 'Book a free water test',
    text: 'Our expert tests hardness, TDS, pH and iron at your home and tells you what your water needs.',
    icon: Droplets,
    tone: 'bg-aqua/15 text-aqua',
  },
} as const

/** Site survey / water test popup. Opened with openLeadForm(); saves a lead in the admin. */
export const LeadFormModal = () => {
  const [open, setOpen] = useState(false)
  const [request, setRequest] = useState<LeadFormRequest>({ kind: 'survey' })
  // Bumped on every open so the form starts fresh.
  const [session, setSession] = useState(0)
  const pathname = usePathname()

  useEffect(() => {
    const onOpen = (event: Event) => {
      setRequest((event as CustomEvent<LeadFormRequest>).detail ?? { kind: 'survey' })
      setSession((s) => s + 1)
      setOpen(true)
    }
    window.addEventListener(OPEN_LEAD_FORM_EVENT, onOpen)
    return () => window.removeEventListener(OPEN_LEAD_FORM_EVENT, onOpen)
  }, [])

  const [openedOn, setOpenedOn] = useState(pathname)
  if (openedOn !== pathname) {
    setOpenedOn(pathname)
    if (open) setOpen(false)
  }

  const copy = COPY[request.kind]
  const Icon = copy.icon

  return (
    <Dialog.Root onOpenChange={setOpen} open={open}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-overlay backdrop-blur-[2px]" />
        <Dialog.Content className="fixed inset-0 z-50 flex overflow-y-auto px-4 py-6 focus:outline-none">
          <div aria-hidden className="fixed inset-0" onClick={() => setOpen(false)} />
          <div className="relative m-auto flex w-full max-w-2xl flex-col items-center gap-4">
            <div className="relative w-full rounded-2xl bg-surface p-5 shadow-2xl sm:p-8">
              <div className="mb-6 flex items-start gap-4">
                <span
                  className={cn(
                    'inline-flex size-12 shrink-0 items-center justify-center rounded-xl',
                    copy.tone,
                  )}
                >
                  <Icon aria-hidden className="size-6" />
                </span>
                <div>
                  <Dialog.Title className="font-heading text-xl font-semibold sm:text-2xl">
                    {copy.title}
                  </Dialog.Title>
                  <Dialog.Description className="mt-1 text-sm text-muted">
                    {copy.text}
                  </Dialog.Description>
                </div>
              </div>
              {request.kind === 'survey' ? (
                <DummyForm
                  className="border-0 p-0 shadow-none"
                  collection="solar-leads"
                  fields={surveyFields(request)}
                  key={session}
                  referencePrefix="SQ"
                  submitLabel="Book free site survey"
                  successText={`Thank you. Our solar advisor will call you ${CALLBACK_TIME} to confirm your survey date.`}
                  successTitle="Survey request received"
                />
              ) : (
                <DummyForm
                  className="border-0 p-0 shadow-none"
                  collection="water-test-requests"
                  fields={waterTestFields}
                  key={session}
                  referencePrefix="WT"
                  submitLabel="Book free water test"
                  successText={`Thank you. Our team will call you ${CALLBACK_TIME} to confirm the visit.`}
                  successTitle="Water test booked"
                />
              )}
            </div>
            <Dialog.Close className="relative inline-flex min-h-11 items-center gap-1.5 rounded-full bg-surface px-5 text-sm font-semibold text-ink shadow-lg hover:bg-surface-alt">
              <X aria-hidden className="size-4" />
              Close
            </Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
