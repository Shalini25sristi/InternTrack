import { useState } from 'react'
import { checkLogin, createAccount, deleteAccount, endSession, readLoggedInUser, saveUser } from '../utils/accounts'
import { SessionContext } from './session'

function SessionProvider({ children }) {
  const [user, setUser] = useState(readLoggedInUser)
  // Resume skills of someone who has not logged in. They are forgotten when the page closes.
  const [guestResume, setGuestResume] = useState(null)

  const session = {
    user,
    guestResume,
    setGuestResume,
    signUp: async (role, details) => setUser(await createAccount(role, details)),
    logIn: async (role, details) => setUser(await checkLogin(role, details)),
    updateUser: (changes) => {
      const nextUser = { ...user, ...changes }
      saveUser(nextUser)
      setUser(nextUser)
    },
    logOut: () => {
      endSession()
      setUser(null)
      setGuestResume(null)
    },
    removeAccount: () => {
      deleteAccount(user.id)
      setUser(null)
      setGuestResume(null)
    },
  }

  return <SessionContext value={session}>{children}</SessionContext>
}

export default SessionProvider
