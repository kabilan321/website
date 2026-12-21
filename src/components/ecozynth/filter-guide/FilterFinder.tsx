'use client'

import {
  ArrowLeft,
  Bath,
  Building,
  CircleHelp,
  CookingPot,
  Droplets,
  Home,
  MessageCircle,
  RotateCcw,
  Sparkles,
  Truck,
  WashingMachine,
  Waves,
  Wind,
  type LucideIcon,
} from 'lucide-react'
import { useState } from 'react'

import type { Product } from '@/demo/data/types'

import { openChat } from '../chat/events'
import { ProductCard } from '../ProductCard'
import { cn } from '../ui/cn'

type Source = 'borewell' | 'municipal' | 'tanker' | 'unsure'
type Problem = 'scaling' | 'hair' | 'lather' | 'appliances'
type Where = 'house' | 'bathroom' | 'kitchen'
type Answers = { source?: Source; problem?: Problem; where?: Where }

type Option<T extends string> = { value: T; label: string; hint: string; icon: LucideIcon }

const QUESTIONS: [
  { key: 'source'; title: string; options: Option<Source>[] },
  { key: 'problem'; title: string; options: Option<Problem>[] },
  { key: 'where'; title: string; options: Option<Where>[] },
] = [
  {
    key: 'source',
    title: 'Where does your water come from?',
    options: [
      { value: 'borewell', label: 'Borewell', hint: 'Usually very hard', icon: Waves },
      {
        value: 'municipal',
        label: 'Municipal (BWSSB)',
        hint: 'Treated with chlorine',
        icon: Building,
      },
      { value: 'tanker', label: 'Tanker', hint: 'Changes week to week', icon: Truck },
      { value: 'unsure', label: 'Not sure', hint: 'Or a mix of sources', icon: CircleHelp },
    ],
  },
  {
    key: 'problem',
    title: 'What bothers you most?',
    options: [
      {
        value: 'scaling',
        label: 'White marks on taps and tiles',
        hint: 'Scaling and stains',
        icon: Sparkles,
      },
      { value: 'hair', label: 'Dry hair and skin', hint: 'After every bath', icon: Wind },
      {
        value: 'lather',
        label: 'Soap does not lather',
        hint: 'Needs more soap and shampoo',
        icon: Droplets,
      },
      {
        value: 'appliances',
        label: 'Scale in geyser or washing machine',
        hint: 'Appliances wear out',
        icon: WashingMachine,
      },
    ],
  },
  {
    key: 'where',
    title: 'Where do you want soft, clean water?',
    options: [
      {
        value: 'house',
        label: 'The whole house',
        hint: 'Every tap, shower and appliance',
        icon: Home,
      },
      { value: 'bathroom', label: 'Bathroom shower', hint: 'For hair and skin', icon: Bath },
      {
        value: 'kitchen',
        label: 'One kitchen or bathroom tap',
        hint: 'A low-cost start',
        icon: CookingPot,
      },
    ],
  },
]

type Kind = 'softener' | 'conditioner' | 'shower' | 'tap'

const KINDS: Record<Kind, { title: string; category: string; match: RegExp }> = {
  softener: {
    title: 'An automatic water softener',
    category: 'automatic-water-softener',
    match: /softener/i,
  },
  conditioner: {
    title: 'A whole-house water conditioner',
    category: 'independent-house-water-conditioner',
    match: /conditioner/i,
  },
  shower: { title: 'A shower filter', category: 'shower-head-filter', match: /shower/i },
  tap: { title: 'A tap filter', category: 'tap-filter', match: /tap/i },
}

/** The product type that best fits the answers, with a short reason and a second option. */
const recommend = ({
  source,
  problem,
  where,
}: Required<Answers>): { kind: Kind; reason: string; also?: Kind } => {
  const hard =
    source === 'borewell' ||
    source === 'tanker' ||
    problem === 'scaling' ||
    problem === 'appliances'
  if (where === 'house') {
    return hard
      ? {
          kind: 'softener',
          reason:
            'Your water is likely hard. A softener removes the calcium and magnesium that cause scaling, for every tap, shower and appliance in the house.',
          also: 'shower',
        }
      : {
          kind: 'conditioner',
          reason:
            'For treated municipal water, a whole-house conditioner reduces scaling and chlorine at the main line without salt or regeneration.',
          also: 'softener',
        }
  }
  if (where === 'bathroom') {
    return {
      kind: 'shower',
      reason:
        problem === 'hair' || source === 'municipal'
          ? 'A shower filter reduces chlorine and hardness right where you bathe, which can help with dry hair and skin. It fits most shower arms in minutes.'
          : 'A shower filter softens the water where you bathe. For heavy scaling across the house, also look at a softener.',
      also: hard ? 'softener' : undefined,
    }
  }
  return {
    kind: 'tap',
    reason:
      'A tap filter treats water at one tap, a simple and low-cost way to start. Fits standard kitchen and bathroom taps.',
    also: hard ? 'softener' : 'shower',
  }
}

const productsFor = (kind: Kind, products: Product[]) => {
  const { category, match } = KINDS[kind]
  const byCategory = products.filter((p) => p.category === category)
  return (byCategory.length ? byCategory : products.filter((p) => match.test(p.name))).slice(0, 3)
}

/** Three quick questions, then the product type that fits and matching products from the shop. */
export const FilterFinder = ({ products }: { products: Product[] }) => {
  const [answers, setAnswers] = useState<Answers>({})
  const step = QUESTIONS.findIndex((q) => !answers[q.key])
  const done = step === -1

  const back = () => {
    const last = done ? QUESTIONS.length - 1 : step - 1
    if (last < 0) return
    setAnswers((a) => ({ ...a, [QUESTIONS[last].key]: undefined }))
  }

  if (done) {
    const result = recommend(answers as Required<Answers>)
    const main = productsFor(result.kind, products)
    const also = result.also ? productsFor(result.also, products).slice(0, 1) : []
    return (
      <div className="rounded-2xl border border-line bg-surface p-5 sm:p-8" role="status">
        <p className="text-sm font-semibold tracking-wide text-aqua-ink uppercase">
          Our suggestion
        </p>
        <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">{KINDS[result.kind].title}</h2>
        <p className="mt-2 max-w-2xl text-muted">{result.reason}</p>

        {main.length ? (
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {[...main, ...also].map((product, i) => (
              <li className="relative" key={product.id}>
                {i >= main.length ? (
                  <span className="absolute -top-2.5 left-3 z-20 rounded-md bg-ink px-2 py-0.5 text-xs font-semibold text-surface">
                    Also consider
                  </span>
                ) : null}
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-6 rounded-xl bg-surface-alt p-4 text-sm">
            This product is coming soon to the shop. Chat with us and we will help you order it.
          </p>
        )}

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-brand-green-dark px-5 font-semibold text-surface hover:bg-brand-green"
            onClick={openChat}
            type="button"
          >
            <MessageCircle aria-hidden className="size-4" />
            Ask an expert
          </button>
          <button
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-line px-5 font-semibold hover:bg-surface-alt"
            onClick={() => setAnswers({})}
            type="button"
          >
            <RotateCcw aria-hidden className="size-4" />
            Start again
          </button>
        </div>
      </div>
    )
  }

  const question = QUESTIONS[step]
  return (
    <div className="rounded-2xl border border-line bg-surface p-5 sm:p-8">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-aqua-ink">
          Question {step + 1} of {QUESTIONS.length}
        </p>
        {step > 0 ? (
          <button
            className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 text-sm font-medium text-muted hover:bg-surface-alt hover:text-ink"
            onClick={back}
            type="button"
          >
            <ArrowLeft aria-hidden className="size-4" />
            Back
          </button>
        ) : null}
      </div>
      <div aria-hidden className="mt-3 flex gap-1.5">
        {QUESTIONS.map((q, i) => (
          <span
            className={cn('h-1.5 flex-1 rounded-full', i <= step ? 'bg-aqua' : 'bg-surface-alt')}
            key={q.key}
          />
        ))}
      </div>
      <fieldset className="mt-6">
        <legend className="text-xl font-semibold sm:text-2xl">{question.title}</legend>
        <div
          className={cn(
            'mt-5 grid gap-3 sm:grid-cols-2',
            question.options.length === 3 && 'lg:grid-cols-3',
          )}
        >
          {question.options.map(({ value, label, hint, icon: Icon }) => (
            <button
              className="group flex items-center gap-4 rounded-xl border border-line bg-surface p-4 text-left transition hover:border-aqua hover:bg-aqua-50"
              key={value}
              onClick={() => setAnswers((a) => ({ ...a, [question.key]: value }))}
              type="button"
            >
              <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-aqua-50 text-aqua-ink transition group-hover:bg-surface">
                <Icon aria-hidden className="size-6" />
              </span>
              <span>
                <span className="block font-semibold">{label}</span>
                <span className="block text-sm text-muted">{hint}</span>
              </span>
            </button>
          ))}
        </div>
      </fieldset>
    </div>
  )
}
