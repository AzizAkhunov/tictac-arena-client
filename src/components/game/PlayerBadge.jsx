export default function PlayerBadge({
  name,
  symbol,
  active = false,
  highlighted = false,
}) {
  return (
    <div
      className={`rounded-3xl border p-5 transition ${
        highlighted
          ? "border-cyan-400/40 bg-cyan-400/10"
          : "border-white/10 bg-white/5"
      } ${active ? "shadow-lg shadow-cyan-900/20 scale-[1.01]" : ""}`}
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <div className="text-sm uppercase tracking-[0.2em] text-slate-300">
            {symbol} Player
          </div>
          <div className="mt-2 text-xl font-black text-white md:text-2xl">
            {name || "Waiting..."}
          </div>
        </div>

        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-2xl font-black text-white md:h-16 md:w-16 md:text-3xl">
          {symbol}
        </div>
      </div>
    </div>
  )
}