const COLORES_BADGE = {
  green: 'bg-emerald-100 text-emerald-700',
  red: 'bg-red-100 text-red-700',
  gray: 'bg-gray-100 text-gray-600',
}

export function Grid({ children, className = '' }) {
  return <div className={`grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 ${className}`}>{children}</div>
}

export function Card({ children, className = '' }) {
  return <div className={`rounded-xl border border-gray-200 bg-white p-6 shadow-sm ${className}`}>{children}</div>
}

export function Text({ children, className = '' }) {
  return <p className={`text-sm text-gray-500 ${className}`}>{children}</p>
}

export function Metric({ children }) {
  return <p className="mt-1 text-3xl font-semibold text-gray-900">{children}</p>
}

export function Badge({ children, color = 'gray' }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${COLORES_BADGE[color]}`}>
      {children}
    </span>
  )
}