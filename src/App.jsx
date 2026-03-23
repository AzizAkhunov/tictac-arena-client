import { Navigate, Route, Routes } from "react-router-dom"
import WelcomePage from "./pages/WelcomePage"
import LobbyPage from "./pages/LobbyPage"
import GamePage from "./pages/GamePage"
import LeaderboardPage from "./pages/LeaderboardPage"
import { useUser } from "./hooks/useUser"

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useUser()

  if (!isAuthenticated) {
    return <Navigate to="/" replace />
  }

  return children
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<WelcomePage />} />
      <Route
        path="/lobby"
        element={
          <ProtectedRoute>
            <LobbyPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/game/:sessionId"
        element={
          <ProtectedRoute>
            <GamePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/leaderboard"
        element={
          <ProtectedRoute>
            <LeaderboardPage />
          </ProtectedRoute>
        }
      />
    </Routes>
  )
}