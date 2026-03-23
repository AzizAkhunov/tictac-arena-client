import { api } from "./axios"

export async function getSessions() {
  const response = await api.get("/sessions")
  return response.data
}

export async function getSessionById(id) {
  const response = await api.get(`/sessions/${id}`)
  return response.data
}

export async function createSession(roomName, playerName) {
  const response = await api.post("/sessions", {
    roomName,
    playerName,
  })
  return response.data
}

export async function joinSession(id, playerName) {
  const response = await api.post(`/sessions/${id}/join`, {
    playerName,
  })
  return response.data
}

export async function leaveSession(id, playerName) {
  const response = await api.post(`/sessions/${id}/leave`, {
    playerName,
  })
  return response.data
}