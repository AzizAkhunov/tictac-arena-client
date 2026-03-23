import { useState } from "react"
import { PlusCircle } from "lucide-react"
import GlassCard from "../ui/GlassCard"
import GradientButton from "../ui/GradientButton"
import SectionTitle from "../ui/SectionTitle"

export default function CreateRoomCard({ userName, onCreateRoom, loading }) {
  const [roomName, setRoomName] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault()

    const trimmed = roomName.trim()

    if (!trimmed) {
      setError("Enter room name")
      return
    }

    setError("")
    const success = await onCreateRoom(trimmed)
    if (success) {
      setRoomName("")
    }
  }

  return (
    <GlassCard className="p-6">
      <SectionTitle
        title="Create a new arena"
        subtitle={`Host a real-time match as ${userName}`}
      />

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          value={roomName}
          onChange={(e) => setRoomName(e.target.value)}
          placeholder="Friday Duel Room"
          className="w-full rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none transition focus:border-cyan-400/60"
        />

        {error ? <div className="text-sm text-rose-300">{error}</div> : null}

        <GradientButton type="submit" disabled={loading} className="w-full">
          <span className="inline-flex items-center gap-2">
            <PlusCircle size={18} />
            {loading ? "Creating..." : "Create Room"}
          </span>
        </GradientButton>
      </form>
    </GlassCard>
  )
}