import { createContext, useContext } from 'react'

export const SessionContext = createContext(null)

// Gives any component the logged-in user, plus logIn, updateUser and logOut.
export function useSession() {
  return useContext(SessionContext)
}
