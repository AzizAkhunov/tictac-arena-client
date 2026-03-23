import { api } from "./axios"

export async function loginPlayer(name) {
  const response = await api.post("/players/login", { name })
  return response.data
}

export async function getPlayerByName(name) {
  const response = await api.get(`/players/${encodeURIComponent(name)}`)
  return response.data
}

export async function getLeaderboard() {
  const response = await api.get("/players/leaderboard")
  return response.data
}