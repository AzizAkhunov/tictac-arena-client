export default function SectionTitle({ title, subtitle }) {
  return (
    <div className="mb-6">
      <h2 className="text-2xl font-bold text-white md:text-3xl">{title}</h2>
      {subtitle ? (
        <p className="mt-2 text-sm text-slate-300 md:text-base">{subtitle}</p>
      ) : null}
    </div>
  )
}