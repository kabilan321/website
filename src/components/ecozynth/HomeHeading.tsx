import { Eyebrow } from './ui/Eyebrow'
import { cn } from './ui/cn'

/** The one section heading style on the home page: label, large title, optional text. */
export const HomeHeading = ({
  eyebrow,
  title,
  text,
  centered = false,
}: {
  eyebrow: string
  title: string
  text?: string
  centered?: boolean
}) => (
  <div className={cn('mb-8 max-w-3xl sm:mb-10', centered && 'mx-auto text-center')}>
    <Eyebrow>{eyebrow}</Eyebrow>
    <h2 className="mt-2 text-3xl leading-tight font-semibold sm:text-4xl">{title}</h2>
    {text ? <p className="mt-3 text-muted">{text}</p> : null}
  </div>
)
