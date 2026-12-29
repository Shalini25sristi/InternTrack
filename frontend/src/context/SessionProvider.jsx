import { useState } from 'react'
import { SessionContext } from './session'

const storageKey = 'interntrack-user'

function readSavedUser() {
  try {
    return JSON.parse(localStorage.getItem(storageKey))
  } catch {
    return null
  }
}

// Demo login: details stay in this browser until the backend is ready.
// Passwords are never passed to this file, so they are never saved.
function SessionProvider({ children }) {
  const [user, setUser] = useState(readSavedUser)

  function save(nextUser) {
    localStorage.setItem(storageKey, JSON.stringify(nextUser))
    setUser(nextUser)
  }

  function logIn(details) {
    const isSamePerson = user?.email === details.email && user?.role === details.role
    save(isSamePerson ? { ...user, ...details } : details)
  }

  function logOut() {
    localStorage.removeItem(storageKey)
    setUser(null)
  }

  return (
    <SessionContext value={{ user, logIn, updateUser: (changes) => save({ ...user, ...changes }), logOut }}>{children}</SessionContext>
  )
}

export default SessionProvider
