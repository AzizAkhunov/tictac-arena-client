import * as signalR from "@microsoft/signalr"

let connection = null

export async function startSignalRConnection() {
  if (connection) {
    return connection
  }

  connection = new signalR.HubConnectionBuilder()
    .withUrl(`${import.meta.env.VITE_API_BASE_URL}/api/hubs/game`)
    .withAutomaticReconnect()
    .build()

  if (connection.state === signalR.HubConnectionState.Disconnected) {
    await connection.start()
  }

  return connection
}

export function getSignalRConnection() {
  return connection
}

export async function stopSignalRConnection() {
  if (connection) {
    await connection.stop()
    connection = null
  }
}