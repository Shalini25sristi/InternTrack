import { useState } from 'react'
import { checkLogin, createAccount, deleteAccount, endSession, readLoggedInUser, saveUser } from '../utils/accounts'
import { SessionContext } from './session'

function SessionProvider({ children }) {
  const [user, setUser] = useState(readLoggedInUser)

  const session = {
    user,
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
    },
    removeAccount: () => {
      deleteAccount(user.id)
      setUser(null)
    },
  }

  return <SessionContext value={session}>{children}</SessionContext>
}

export default SessionProvider
