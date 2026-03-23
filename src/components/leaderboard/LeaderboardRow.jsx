import { Crown, Medal, ShieldCheck } from "lucide-react"

function getRankIcon(rank) {
  if (rank === 1) return <Crown size={18} className="text-amber-300" />
  if (rank === 2) return <Medal size={18} className="text-slate-300" />
  if (rank === 3) return <Medal size={18} className="text-amber-700" />
  return <ShieldCheck size={18} className="text-cyan-300" />
}

export default function LeaderboardRow({ player, rank, currentUserName }) {
  const isCurrentUser =
    player.name?.toLowerCase() === currentUserName?.toLowerCase()

  const winRate =
    player.gamesPlayed > 0
      ? Math.round((player.wins / player.gamesPlayed) * 100)
      : 0

  return (
    <div
      className={`grid grid-cols-[70px_minmax(0,1.4fr)_repeat(5,minmax(70px,1fr))] items-center gap-3 rounded-2xl border px-4 py-4 text-sm md:text-base ${
        isCurrentUser
          ? "border-cyan-400/30 bg-cyan-400/10"
          : "border-white/10 bg-white/5"
      }`}
    >
      <div className="flex items-center gap-2 font-semibold text-white">
        {getRankIcon(rank)}
        <span>#{rank}</span>
      </div>

      <div className="min-w-0">
        <div className="truncate font-bold text-white">
          {player.name}
          {isCurrentUser ? (
            <span className="ml-2 rounded-full bg-cyan-400/15 px-2 py-1 text-xs font-medium text-cyan-200">
              You
            </span>
          ) : null}
        </div>
      </div>

      <div className="text-center text-white">{player.gamesPlayed}</div>
      <div className="text-center font-semibold text-emerald-300">{player.wins}</div>
      <div className="text-center font-semibold text-rose-300">{player.losses}</div>
      <div className="text-center font-semibold text-slate-200">{player.draws}</div>
      <div className="text-center font-bold text-cyan-200">{winRate}%</div>
    </div>
  )
}