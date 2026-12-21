import { FileText, Landmark, Lock, ShieldCheck, Wrench, type LucideIcon } from 'lucide-react'

type Item = { icon: LucideIcon; text: string }

const ITEMS: Record<'shop' | 'system', Item[]> = {
  shop: [
    { icon: ShieldCheck, text: 'Warranty as per manufacturer' },
    { icon: Wrench, text: 'Installation support' },
    { icon: FileText, text: 'GST invoice' },
    { icon: Lock, text: 'Secure payment' },
  ],
  system: [
    { icon: ShieldCheck, text: 'Warranty as per manufacturer' },
    { icon: Wrench, text: 'Installed by our team' },
    { icon: FileText, text: 'GST invoice' },
    { icon: Landmark, text: 'Subsidy paperwork help' },
  ],
}

/** Small reassurance row under the buy buttons. `system` = a solar system sold after a survey. */
export const TrustRow = ({ system = false }: { system?: boolean }) => (
  <ul className="grid grid-cols-2 gap-3 border-t border-line pt-4 text-sm">
    {ITEMS[system ? 'system' : 'shop'].map(({ icon: ItemIcon, text }) => (
      <li className="flex items-center gap-2" key={text}>
        <ItemIcon aria-hidden className="size-4 shrink-0 text-brand-green-dark" />
        {text}
      </li>
    ))}
  </ul>
)
