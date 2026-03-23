import { RefreshCcw, LogOut, Trophy, Swords } from "lucide-react"
import toast from "react-hot-toast"
import GlassCard from "../ui/GlassCard"
import GradientButton from "../ui/GradientButton"

function getStatusText(session, mySymbol) {
  if (!session) return "Loading game..."

  if (session.status === "Waiting") {
    return "Waiting for opponent to join..."
  }

  if (session.status === "Finished") {
    if (session.winner === "Draw") {
      return "It's a draw."
    }

    if (session.winner === mySymbol) {
      return "You won the match!"
    }

    return "You lost this round."
  }

  return session.currentTurn === mySymbol ? "Your turn" : "Opponent's turn"
}

export default function GameStatusPanel({
  session,
  mySymbol,
  onRematch,
  onLeave,
  rematchLoading,
  leaveLoading,
}) {
  const statusText = getStatusText(session, mySymbol)
  const isFinished = session?.status === "Finished"

  const handleCopyRoomId = async () => {
    try {
      await navigator.clipboard.writeText(session?.id || "")
      toast.success("Room ID copied")
    } catch {
      toast.error("Could not copy room ID")
    }
  }

  return (
    <div className="space-y-5">
      <GlassCard className="p-6">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 via-cyan-500 to-emerald-500">
            <Swords size={22} />
          </div>
          <div>
            <div className="text-sm text-slate-300">Room</div>
            <div className="text-xl font-bold text-white">{session?.roomName}</div>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="text-sm text-slate-300">Status</div>
          <div className="mt-2 text-lg font-semibold text-white">{statusText}</div>
        </div>

        <div className="mt-4">
          <button
            onClick={handleCopyRoomId}
            className="w-full rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-sm font-medium text-slate-200 transition hover:bg-white/10"
          >
            Copy Room ID
          </button>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="text-sm text-slate-300">Your symbol</div>
            <div className="mt-2 text-3xl font-black text-cyan-300">{mySymbol || "—"}</div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="text-sm text-slate-300">Current turn</div>
            <div className="mt-2 text-3xl font-black text-white">{session?.currentTurn || "—"}</div>
          </div>
        </div>

        {session?.winner ? (
          <div className="mt-4 rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-4 text-emerald-100">
            <div className="flex items-center gap-2 font-semibold">
              <Trophy size={18} />
              Winner: {session.winner}
            </div>
          </div>
        ) : null}
      </GlassCard>

      <GlassCard className="p-6">
        <div className="space-y-3">
          <GradientButton
            onClick={onRematch}
            disabled={!isFinished || rematchLoading}
            className="w-full"
          >
            <span className="inline-flex items-center gap-2">
              <RefreshCcw size={18} />
              {rematchLoading ? "Requesting..." : "Request Rematch"}
            </span>
          </GradientButton>

          <button
            onClick={onLeave}
            disabled={leaveLoading}
            className="w-full rounded-2xl border border-white/10 bg-white/6 px-5 py-3 font-semibold text-white transition hover:bg-white/10 disabled:opacity-60"
          >
            <span className="inline-flex items-center gap-2">
              <LogOut size={18} />
              {leaveLoading ? "Leaving..." : "Leave Room"}
            </span>
          </button>
        </div>
      </GlassCard>
    </div>
  )
}