import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Sparkles, Swords, Trophy } from "lucide-react"
import GlassCard from "../components/ui/GlassCard"
import GradientButton from "../components/ui/GradientButton"
import { loginPlayer } from "../api/playerApi"
import { useUser } from "../hooks/useUser"
import toast from "react-hot-toast"

export default function WelcomePage() {
  const [name, setName] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const navigate = useNavigate()
  const { setUserName } = useUser()

  const handleSubmit = async (e) => {
    e.preventDefault()

    const trimmed = name.trim()

    if (!trimmed) {
      setError("Enter your name")
      return
    }

    try {
      setLoading(true)
      setError("")
      await loginPlayer(trimmed)
      setUserName(trimmed)
      toast.success(`Welcome, ${trimmed}!`)
      navigate("/lobby")
    } catch {
      setError("Could not enter the arena")
      toast.error("Login failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="grid w-full max-w-6xl gap-8 lg:grid-cols-2 lg:items-center">
        <div>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
            <Sparkles size={16} />
            Portfolio-ready multiplayer experience
          </div>

          <h1 className="max-w-2xl text-4xl font-black leading-tight text-white md:text-6xl">
            Remote tic-tac-toe
            <span className="text-gradient"> reimagined</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 md:text-lg">
            Create rooms, challenge real opponents, track your stats and climb the leaderboard in a polished real-time battle arena.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <GlassCard className="p-4">
              <Swords className="text-cyan-300" size={22} />
              <div className="mt-3 font-semibold text-white">Live Duels</div>
              <div className="mt-1 text-sm text-slate-300">Instant moves without refresh</div>
            </GlassCard>

            <GlassCard className="p-4">
              <Trophy className="text-emerald-300" size={22} />
              <div className="mt-3 font-semibold text-white">Persistent Stats</div>
              <div className="mt-1 text-sm text-slate-300">Wins, losses and draws saved</div>
            </GlassCard>

            <GlassCard className="p-4">
              <Sparkles className="text-indigo-300" size={22} />
              <div className="mt-3 font-semibold text-white">Startup Feel</div>
              <div className="mt-1 text-sm text-slate-300">Modern sleek game platform UI</div>
            </GlassCard>
          </div>
        </div>

        <GlassCard className="p-6 md:p-8">
          <div className="mb-2 text-sm uppercase tracking-[0.25em] text-cyan-200/80">
            Enter the arena
          </div>
          <h2 className="text-3xl font-bold text-white">Start playing in seconds</h2>
          <p className="mt-3 text-slate-300">
            No password, no registration, no friction. Just choose your player name and jump into the lobby.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <div>
              <label className="mb-2 block text-sm text-slate-300">Player name</label>
              <input
                type="text"
                placeholder="Aziz"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none transition focus:border-cyan-400/60"
              />
            </div>

            {error ? <div className="text-sm text-rose-300">{error}</div> : null}

            <GradientButton type="submit" disabled={loading} className="w-full">
              {loading ? "Entering..." : "Enter Lobby"}
            </GradientButton>
          </form>
        </GlassCard>
      </div>
    </div>
  )
}