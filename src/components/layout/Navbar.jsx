import { Link, NavLink, useNavigate } from "react-router-dom"
import { Trophy, Gamepad2, LogOut } from "lucide-react"
import { useUser } from "../../hooks/useUser"

export default function Navbar() {
  const { userName, isAuthenticated, logout } = useUser()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate("/")
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/40 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 via-cyan-500 to-emerald-500 shadow-lg">
            <Gamepad2 size={22} />
          </div>
          <div>
            <div className="text-lg font-bold text-white md:text-xl">TicTac Arena</div>
            <div className="text-xs text-slate-400">Real-time multiplayer duels</div>
          </div>
        </Link>

        <div className="flex items-center gap-3">
          <NavLink
            to="/lobby"
            className={({ isActive }) =>
              `rounded-xl px-3 py-2 text-sm font-medium transition ${
                isActive ? "bg-white/12 text-white" : "text-slate-300 hover:bg-white/8 hover:text-white"
              }`
            }
          >
            Lobby
          </NavLink>

          <NavLink
            to="/leaderboard"
            className={({ isActive }) =>
              `flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition ${
                isActive ? "bg-white/12 text-white" : "text-slate-300 hover:bg-white/8 hover:text-white"
              }`
            }
          >
            <Trophy size={16} />
            Leaderboard
          </NavLink>

          {isAuthenticated ? (
            <>
              <div className="hidden rounded-xl bg-white/8 px-3 py-2 text-sm text-slate-200 md:block">
                {userName}
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 rounded-xl bg-white/8 px-3 py-2 text-sm text-slate-200 transition hover:bg-white/12 hover:text-white"
              >
                <LogOut size={16} />
                Exit
              </button>
            </>
          ) : null}
        </div>
      </div>
    </header>
  )
}