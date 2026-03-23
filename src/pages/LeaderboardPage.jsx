import { useEffect, useMemo, useState } from "react"
import { Trophy, Crown, Sparkles } from "lucide-react"
import AppShell from "../components/layout/AppShell"
import GlassCard from "../components/ui/GlassCard"
import SectionTitle from "../components/ui/SectionTitle"
import LoadingScreen from "../components/ui/LoadingScreen"
import StatCard from "../components/ui/StatCard"
import LeaderboardRow from "../components/leaderboard/LeaderboardRow"
import { getLeaderboard } from "../api/playerApi"
import { useUser } from "../hooks/useUser"

export default function LeaderboardPage() {
  const { userName } = useUser()
  const [players, setPlayers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    let mounted = true

    async function loadLeaderboard() {
      try {
        setLoading(true)
        setError("")
        const data = await getLeaderboard()
        if (mounted) {
          setPlayers(data)
        }
      } catch {
        if (mounted) {
          setError("Could not load leaderboard")
        }
      } finally {
        if (mounted) {
          setLoading(false)
        }
      }
    }

    loadLeaderboard()

    return () => {
      mounted = false
    }
  }, [])

  const topThree = useMemo(() => players.slice(0, 3), [players])

  const totals = useMemo(() => {
    return players.reduce(
      (acc, player) => {
        acc.players += 1
        acc.games += player.gamesPlayed
        acc.wins += player.wins
        return acc
      },
      { players: 0, games: 0, wins: 0 }
    )
  }, [players])

  if (loading) {
    return <LoadingScreen text="Loading leaderboard..." />
  }

  return (
    <AppShell>
      <div className="space-y-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-amber-400/20 bg-amber-400/10 px-4 py-2 text-sm text-amber-200">
              <Sparkles size={16} />
              Competitive ranking
            </div>
            <h1 className="text-3xl font-black text-white md:text-5xl">
              Global <span className="text-gradient">leaderboard</span>
            </h1>
            <p className="mt-3 max-w-2xl text-slate-300">
              See who dominates the arena, compare win rates and track your climb to the top.
            </p>
          </div>

          <GlassCard className="flex items-center gap-3 px-5 py-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 via-orange-400 to-yellow-300 text-slate-900">
              <Trophy size={22} />
            </div>
            <div>
              <div className="text-sm text-slate-300">Current player</div>
              <div className="font-semibold text-white">{userName}</div>
            </div>
          </GlassCard>
        </div>

        {error ? (
          <div className="rounded-2xl border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-200">
            {error}
          </div>
        ) : null}

        <div className="grid gap-4 md:grid-cols-3">
          <StatCard label="Players ranked" value={totals.players} />
          <StatCard label="Games recorded" value={totals.games} />
          <StatCard label="Wins total" value={totals.wins} />
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {topThree.map((player, index) => {
            const rank = index + 1
            const winRate =
              player.gamesPlayed > 0
                ? Math.round((player.wins / player.gamesPlayed) * 100)
                : 0

            return (
              <GlassCard
                key={player.id || `${player.name}-${rank}`}
                className={`p-6 ${
                  rank === 1
                    ? "border-amber-300/30 bg-amber-400/10"
                    : rank === 2
                    ? "border-slate-300/20"
                    : "border-orange-700/20"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="text-sm text-slate-300">Rank #{rank}</div>
                  {rank === 1 ? <Crown size={20} className="text-amber-300" /> : null}
                </div>

                <div className="mt-4 text-2xl font-black text-white">{player.name}</div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-white/8 p-3">
                    <div className="text-xs text-slate-300">Wins</div>
                    <div className="mt-1 text-xl font-bold text-emerald-300">{player.wins}</div>
                  </div>
                  <div className="rounded-2xl bg-white/8 p-3">
                    <div className="text-xs text-slate-300">Win Rate</div>
                    <div className="mt-1 text-xl font-bold text-cyan-200">{winRate}%</div>
                  </div>
                </div>
              </GlassCard>
            )
          })}
        </div>

        <GlassCard className="p-6">
          <SectionTitle
            title="Full rankings"
            subtitle="Players are sorted by wins and total games played."
          />

          {players.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center text-slate-300">
              No players found yet.
            </div>
          ) : (
            <div className="space-y-3 overflow-x-auto">
              <div className="grid min-w-[860px] grid-cols-[70px_minmax(0,1.4fr)_repeat(5,minmax(70px,1fr))] gap-3 px-4 pb-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                <div>Rank</div>
                <div>Player</div>
                <div className="text-center">Games</div>
                <div className="text-center">Wins</div>
                <div className="text-center">Losses</div>
                <div className="text-center">Draws</div>
                <div className="text-center">Win Rate</div>
              </div>

              <div className="min-w-[860px] space-y-3">
                {players.map((player, index) => (
                  <LeaderboardRow
                    key={player.id || `${player.name}-${index}`}
                    player={player}
                    rank={index + 1}
                    currentUserName={userName}
                  />
                ))}
              </div>
            </div>
          )}
        </GlassCard>
      </div>
    </AppShell>
  )
}