/** "Work in progress" pill with a live pulse. `tone` is the surface it sits on. */
export default function StatusBadge({ tone = 'dark', label = 'Work in progress', className = '' }) {
  const colors = tone === 'dark' ? 'bg-paper text-ink' : 'bg-ink text-paper'
  return (
    <span className={`eyebrow inline-flex items-center gap-2 rounded-full px-2.5 py-1 ${colors} ${className}`}>
      <span className="relative flex size-1.5" aria-hidden="true">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-current opacity-60" />
        <span className="relative inline-flex size-1.5 rounded-full bg-current" />
      </span>
      {label}
    </span>
  )
}
