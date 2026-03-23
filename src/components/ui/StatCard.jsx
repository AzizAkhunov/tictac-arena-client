import GlassCard from "./GlassCard"

export default function StatCard({ label, value }) {
  return (
    <GlassCard className="p-4">
      <div className="text-sm text-slate-300">{label}</div>
      <div className="mt-2 text-2xl font-bold text-white">{value}</div>
    </GlassCard>
  )
}