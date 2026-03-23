export const USER_NAME_KEY = "tictac_arena_user_name"

export function saveUserName(name) {
  localStorage.setItem(USER_NAME_KEY, name)
}

export function getUserName() {
  return localStorage.getItem(USER_NAME_KEY) || ""
}

export function clearUserName() {
  localStorage.removeItem(USER_NAME_KEY)
}