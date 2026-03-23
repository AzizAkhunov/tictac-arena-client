import { useEffect, useMemo, useRef, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import toast from "react-hot-toast"
import AppShell from "../components/layout/AppShell"
import GlassCard from "../components/ui/GlassCard"
import LoadingScreen from "../components/ui/LoadingScreen"
import SectionTitle from "../components/ui/SectionTitle"
import PlayerBadge from "../components/game/PlayerBadge"
import GameBoard from "../components/game/GameBoard"
import GameStatusPanel from "../components/game/GameStatusPanel"
import { useUser } from "../hooks/useUser"
import { getSessionById, leaveSession } from "../api/sessionApi"
import { startSignalRConnection } from "../services/signalr"

export default function GamePage() {
  const { sessionId } = useParams()
  const navigate = useNavigate()
  const { userName } = useUser()

  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [rematchLoading, setRematchLoading] = useState(false)
  const [leaveLoading, setLeaveLoading] = useState(false)

  const previousPlayerORef = useRef("")
  const previousFinishedRef = useRef(false)

  const mySymbol = useMemo(() => {
    if (!session || !userName) return ""

    if (session.playerXName?.toLowerCase() === userName.toLowerCase()) return "X"
    if (session.playerOName?.toLowerCase() === userName.toLowerCase()) return "O"

    return ""
  }, [session, userName])

  const isMyTurn =
    session?.status === "InProgress" && session?.currentTurn === mySymbol

  const boardDisabled =
    !session ||
    session.status !== "InProgress" ||
    !mySymbol ||
    !isMyTurn

  useEffect(() => {
    let mounted = true
    let connection

    async function loadGame() {
      try {
        setLoading(true)
        setError("")

        const sessionData = await getSessionById(sessionId)

        if (!mounted) return
        setSession(sessionData)

        connection = await startSignalRConnection()

        connection.off("GameUpdated")
        connection.off("GameFinished")
        connection.off("RematchUpdated")
        connection.off("SessionLeft")
        connection.off("MoveRejected")
        connection.off("RematchRejected")
        connection.off("LeaveRejected")

        connection.on("GameUpdated", (updatedSession) => {
          if (updatedSession?.id === sessionId) {
            setSession(updatedSession)
          }
        })

        connection.on("GameFinished", (updatedSession) => {
          if (updatedSession?.id === sessionId) {
            setSession(updatedSession)
          }
        })

        connection.on("RematchUpdated", (updatedSession) => {
          if (updatedSession?.id === sessionId) {
            setSession(updatedSession)
          }
        })

        connection.on("SessionLeft", (payload) => {
          if (payload?.session?.id === sessionId) {
            setSession(payload.session)
          } else if (!payload?.session) {
            navigate("/lobby")
          }
        })

        connection.on("MoveRejected", (message) => {
          setError(message || "Move rejected")
          toast.error(message || "Move rejected")
        })

        connection.on("RematchRejected", (message) => {
          setError(message || "Rematch rejected")
          toast.error(message || "Rematch rejected")
        })

        connection.on("LeaveRejected", (message) => {
          setError(message || "Leave rejected")
          toast.error(message || "Leave rejected")
        })

        try {
          await connection.invoke("JoinRoom", sessionId)
        } catch {
        }
      } catch {
        if (mounted) {
          setError("Could not load game")
          toast.error("Could not load game")
        }
      } finally {
        if (mounted) {
          setLoading(false)
        }
      }
    }

    loadGame()

    return () => {
      mounted = false
      if (connection) {
        connection.invoke("LeaveRoom", sessionId).catch(() => {})
      }
    }
  }, [sessionId, navigate])

  useEffect(() => {
    if (!session) return

    if (
      session.playerOName &&
      previousPlayerORef.current !== session.playerOName
    ) {
      if (previousPlayerORef.current) {
        toast.success(`${session.playerOName} joined the room`)
      }
      previousPlayerORef.current = session.playerOName
    }

    const isFinished = session.status === "Finished"

    if (isFinished && !previousFinishedRef.current) {
      if (session.winner === "Draw") {
        toast("Draw game")
      } else if (session.winner === mySymbol) {
        toast.success("You won the match!")
      } else if (session.winner) {
        toast.error("You lost this round")
      }
    }

    previousFinishedRef.current = isFinished
  }, [session, mySymbol])

  const handleCellClick = async (cellIndex) => {
    try {
      setError("")
      const connection = await startSignalRConnection()
      await connection.invoke("MakeMove", sessionId, userName, cellIndex)
    } catch {
      setError("Could not send move")
      toast.error("Could not send move")
    }
  }

  const handleRematch = async () => {
    try {
      setRematchLoading(true)
      setError("")
      const connection = await startSignalRConnection()
      await connection.invoke("RequestRematch", sessionId, userName)
      toast.success("Rematch requested")
    } catch {
      setError("Could not request rematch")
      toast.error("Could not request rematch")
    } finally {
      setRematchLoading(false)
    }
  }

  const handleLeave = async () => {
    try {
      setLeaveLoading(true)
      setError("")

      const connection = await startSignalRConnection()

      try {
        await connection.invoke("PlayerLeaveSession", sessionId, userName)
      } catch {
        await leaveSession(sessionId, userName)
      }

      toast.success("You left the room")
      navigate("/lobby")
    } catch {
      setError("Could not leave room")
      toast.error("Could not leave room")
    } finally {
      setLeaveLoading(false)
    }
  }

  if (loading) {
    return <LoadingScreen text="Loading game room..." />
  }

  if (!session) {
    return (
      <AppShell>
        <GlassCard className="p-8 text-center">
          <div className="text-2xl font-bold text-white">Room not found</div>
        </GlassCard>
      </AppShell>
    )
  }

  return (
    <AppShell>
      <div className="space-y-8">
        <SectionTitle
          title="Live match arena"
          subtitle="Remote real-time duel with instant board updates."
        />

        {error ? (
          <div className="rounded-2xl border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-200">
            {error}
          </div>
        ) : null}

        <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_360px]">
          <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              <PlayerBadge
                name={session.playerXName}
                symbol="X"
                active={session.currentTurn === "X"}
                highlighted={mySymbol === "X"}
              />
              <PlayerBadge
                name={session.playerOName}
                symbol="O"
                active={session.currentTurn === "O"}
                highlighted={mySymbol === "O"}
              />
            </div>

            <GlassCard className="p-5 md:p-6">
              <div className="mx-auto max-w-2xl">
                <GameBoard
                  board={session.board}
                  onCellClick={handleCellClick}
                  disabled={boardDisabled}
                  winning={session.status === "Finished" && !!session.winner}
                />
              </div>

              {session.status === "Waiting" ? (
                <div className="mt-6 rounded-3xl border border-amber-400/20 bg-amber-400/10 p-5 text-center">
                  <div className="text-sm uppercase tracking-[0.2em] text-amber-200/80">
                    Waiting Room
                  </div>
                  <div className="mt-2 text-2xl font-black text-white">
                    Waiting for opponent
                  </div>
                  <div className="mt-2 text-slate-200">
                    Share the room or stay here — the match starts instantly when someone joins.
                  </div>
                </div>
              ) : null}

              {session.status === "Finished" ? (
                <div className="mt-6 rounded-3xl border border-emerald-400/20 bg-emerald-400/10 p-5 text-center">
                  <div className="text-sm uppercase tracking-[0.2em] text-emerald-200/80">
                    Match Result
                  </div>
                  <div className="mt-2 text-2xl font-black text-white">
                    {session.winner === "Draw"
                      ? "Draw"
                      : session.winner === mySymbol
                      ? "Victory"
                      : "Defeat"}
                  </div>
                  <div className="mt-2 text-slate-200">
                    {session.winner === "Draw"
                      ? "Neither side managed to break the deadlock."
                      : session.winner === mySymbol
                      ? "Brilliant play. Queue up for a rematch."
                      : "Close one. Hit rematch and take revenge."}
                  </div>
                </div>
              ) : null}

              <div className="mt-5 text-center text-sm text-slate-300">
                {session.status === "Waiting" && "Waiting for a second player to join."}
                {session.status === "InProgress" &&
                  (isMyTurn ? "Make your move." : "Opponent is thinking...")}
                {session.status === "Finished" &&
                  (session.winner === "Draw"
                    ? "The match ended in a draw."
                    : `Match finished. Winner: ${session.winner}`)}
              </div>
            </GlassCard>
          </div>

          <GameStatusPanel
            session={session}
            mySymbol={mySymbol}
            onRematch={handleRematch}
            onLeave={handleLeave}
            rematchLoading={rematchLoading}
            leaveLoading={leaveLoading}
          />
        </div>
      </div>
    </AppShell>
  )
}