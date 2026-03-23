import GlassCard from "../ui/GlassCard"
import StatCard from "../ui/StatCard"
import SectionTitle from "../ui/SectionTitle"

export default function PlayerStatsPanel({ player }) {
  const winRate =
    player && player.gamesPlayed > 0
      ? Math.round((player.wins / player.gamesPlayed) * 100)
      : 0

  return (
    <GlassCard className="p-6">
      <SectionTitle
        title={`Welcome back, ${player?.name || "Player"}`}
        subtitle="Your profile is persistent, so every duel matters."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard label="Games" value={player?.gamesPlayed ?? 0} />
        <StatCard label="Wins" value={player?.wins ?? 0} />
        <StatCard label="Losses" value={player?.losses ?? 0} />
        <StatCard label="Draws" value={player?.draws ?? 0} />
        <StatCard label="Win Rate" value={`${winRate}%`} />
      </div>
    </GlassCard>
  )
}