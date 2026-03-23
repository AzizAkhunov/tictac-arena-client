import { useEffect, useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import { Swords, Sparkles } from "lucide-react"
import AppShell from "../components/layout/AppShell"
import GlassCard from "../components/ui/GlassCard"
import SectionTitle from "../components/ui/SectionTitle"
import LoadingScreen from "../components/ui/LoadingScreen"
import PlayerStatsPanel from "../components/lobby/PlayerStatsPanel"
import CreateRoomCard from "../components/lobby/CreateRoomCard"
import SessionCard from "../components/lobby/SessionCard"
import { useUser } from "../hooks/useUser"
import { getPlayerByName } from "../api/playerApi"
import { createSession, getSessions, joinSession } from "../api/sessionApi"
import { startSignalRConnection } from "../services/signalr"
import toast from "react-hot-toast"

export default function LobbyPage() {
  const { userName } = useUser()
  const navigate = useNavigate()

  const [player, setPlayer] = useState(null)
  const [sessions, setSessions] = useState([])
  const [loading, setLoading] = useState(true)
  const [creatingRoom, setCreatingRoom] = useState(false)
  const [joiningSessionId, setJoiningSessionId] = useState("")
  const [error, setError] = useState("")

  const activeSessions = useMemo(() => {
    return [...sessions].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
  }, [sessions])

  useEffect(() => {
    let mounted = true
    let connection

    async function loadLobby() {
      try {
        setLoading(true)
        setError("")

        const [playerData, sessionsData] = await Promise.all([
          getPlayerByName(userName),
          getSessions(),
        ])

        if (!mounted) return

        setPlayer(playerData)
        setSessions(sessionsData)

        connection = await startSignalRConnection()

        connection.off("LobbyUpdated")
        connection.on("LobbyUpdated", (updatedSessions) => {
          setSessions(updatedSessions)
        })

        try {
          await connection.invoke("JoinLobby")
        } catch {
        }
      } catch {
        if (mounted) {
          setError("Could not load lobby")
        }
      } finally {
        if (mounted) {
          setLoading(false)
        }
      }
    }

    loadLobby()

    return () => {
      mounted = false
      if (connection) {
        connection.invoke("LeaveLobby").catch(() => {})
      }
    }
  }, [userName])

  const handleCreateRoom = async (roomName) => {
  try {
    setCreatingRoom(true)
    setError("")
    const session = await createSession(roomName, userName)
    toast.success("Room created")
    navigate(`/game/${session.id}`)
    return true
  } catch {
    setError("Could not create room")
    toast.error("Could not create room")
    return false
  } finally {
    setCreatingRoom(false)
  }
}

  const handleJoinSession = async (sessionId) => {
  try {
    setJoiningSessionId(sessionId)
    setError("")
    await joinSession(sessionId, userName)
    toast.success("Joined match")
    navigate(`/game/${sessionId}`)
  } catch {
    setError("Could not join session")
    toast.error("Could not join session")
  } finally {
    setJoiningSessionId("")
  }
}

  if (loading) {
    return <LoadingScreen text="Loading lobby..." />
  }

  return (
    <AppShell>
      <div className="space-y-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
              <Sparkles size={16} />
              Real-time multiplayer lobby
            </div>
            <h1 className="text-3xl font-black text-white md:text-5xl">
              Choose your next <span className="text-gradient">battle</span>
            </h1>
            <p className="mt-3 max-w-2xl text-slate-300">
              Create a room, challenge another player and jump into a live match with instant move updates.
            </p>
          </div>

          <GlassCard className="flex items-center gap-3 px-5 py-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 via-cyan-500 to-emerald-500">
              <Swords size={22} />
            </div>
            <div>
              <div className="text-sm text-slate-300">Signed in as</div>
              <div className="font-semibold text-white">{userName}</div>
            </div>
          </GlassCard>
        </div>

        {error ? (
          <div className="rounded-2xl border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-200">
            {error}
          </div>
        ) : null}

        <PlayerStatsPanel player={player} />

        <div className="grid gap-8 xl:grid-cols-[360px_minmax(0,1fr)]">
          <div>
            <CreateRoomCard
              userName={userName}
              onCreateRoom={handleCreateRoom}
              loading={creatingRoom}
            />
          </div>

          <div>
            <SectionTitle
              title="Open game sessions"
              subtitle="Join an existing room or wait for someone to challenge you."
            />

            {activeSessions.length === 0 ? (
              <GlassCard className="p-8 text-center">
                <div className="text-xl font-semibold text-white">No rooms yet</div>
                <div className="mt-2 text-slate-300">
                  Be the first one to create a room and start the action.
                </div>
              </GlassCard>
            ) : (
              <div className="grid gap-5 md:grid-cols-2 2xl:grid-cols-3">
                {activeSessions.map((session) => (
                  <SessionCard
                    key={session.id}
                    session={session}
                    userName={userName}
                    joining={joiningSessionId === session.id}
                    onJoin={handleJoinSession}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  )
}