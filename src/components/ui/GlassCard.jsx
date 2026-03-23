export default function GlassCard({ children, className = "" }) {
  return (
    <div className={`glass rounded-3xl shadow-2xl ${className}`}>
      {children}
    </div>
  )
}