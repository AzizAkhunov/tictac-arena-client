import { createContext, useEffect, useMemo, useState } from "react"
import { clearUserName, getUserName, saveUserName } from "../utils/storage"

export const UserContext = createContext(null)

export function UserProvider({ children }) {
  const [userName, setUserNameState] = useState("")

  useEffect(() => {
    const savedName = getUserName()
    if (savedName) {
      setUserNameState(savedName)
    }
  }, [])

  const setUserName = (name) => {
    const trimmed = name.trim()
    setUserNameState(trimmed)
    saveUserName(trimmed)
  }

  const logout = () => {
    setUserNameState("")
    clearUserName()
  }

  const value = useMemo(
    () => ({
      userName,
      isAuthenticated: !!userName,
      setUserName,
      logout,
    }),
    [userName]
  )

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>
}