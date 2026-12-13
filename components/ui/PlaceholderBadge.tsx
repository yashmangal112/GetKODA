/**
 * Renders a subtle "placeholder" tag ONLY in development so unconfirmed specs,
 * claims, metrics, and media slots are easy to audit before launch.
 */
export function PlaceholderBadge({
  show = true,
  label = 'placeholder',
  className = '',
}: {
  show?: boolean
  label?: string
  className?: string
}) {
  if (process.env.NODE_ENV !== 'development' || !show) return null

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border border-koda-primary/35 bg-koda-primary-soft px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-koda-primary-text ${className}`}
    >
      {label}
    </span>
  )
}
