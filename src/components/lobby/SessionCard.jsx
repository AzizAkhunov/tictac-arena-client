import { Clock3, PlayCircle, Users, Trophy } from "lucide-react"
import GlassCard from "../ui/GlassCard"
import GradientButton from "../ui/GradientButton"

function getStatusStyles(status) {
  switch (status) {
    case "Waiting":
      return "bg-amber-400/15 text-amber-200 border border-amber-300/20"
    case "InProgress":
      return "bg-emerald-400/15 text-emerald-200 border border-emerald-300/20"
    case "Finished":
      return "bg-slate-400/15 text-slate-200 border border-slate-300/20"
    default:
      return "bg-white/10 text-white border border-white/10"
  }
}

export default function SessionCard({ session, userName, onJoin, joining }) {
  const canJoin =
    session.status === "Waiting" &&
    session.playerXName?.toLowerCase() !== userName.toLowerCase()

  return (
    <GlassCard className="flex h-full flex-col p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-xl font-bold text-white">{session.roomName}</div>
          <div className="mt-2 text-sm text-slate-300">
            Host: <span className="font-medium text-white">{session.playerXName}</span>
          </div>
        </div>

        <div
          className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyles(session.status)}`}
        >
          {session.status}
        </div>
      </div>

      <div className="mt-5 space-y-3 text-sm text-slate-300">
        <div className="flex items-center gap-2">
          <Users size={16} />
          <span>
            Players: {session.playerXName}
            {session.playerOName ? ` vs ${session.playerOName}` : " vs waiting..."}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <PlayCircle size={16} />
          <span>Current turn: {session.currentTurn || "—"}</span>
        </div>

        <div className="flex items-center gap-2">
          <Clock3 size={16} />
          <span>
            Created: {new Date(session.createdAt).toLocaleString()}
          </span>
        </div>

        {session.winner ? (
          <div className="flex items-center gap-2 text-cyan-200">
            <Trophy size={16} />
            <span>Winner: {session.winner}</span>
          </div>
        ) : null}
      </div>

      <div className="mt-6">
        <GradientButton
          onClick={() => onJoin(session.id)}
          disabled={!canJoin || joining}
          className="w-full"
        >
          {joining ? "Joining..." : canJoin ? "Join Match" : "Unavailable"}
        </GradientButton>
      </div>
    </GlassCard>
  )
}