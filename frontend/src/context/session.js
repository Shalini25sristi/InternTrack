import { createContext, useContext } from 'react'

export const SessionContext = createContext(null)

// Gives any component the logged-in user, plus signUp, logIn, updateUser, logOut and removeAccount.
export function useSession() {
  return useContext(SessionContext)
}

// The logged-in student's own applications, and the ways to change them.
export function useApplications() {
  const { user, updateUser } = useSession()
  const applications = user?.applications ?? []
  const save = (next) => updateUser({ applications: next })

  return {
    applications,
    addApplication: (application) => save([application, ...applications.filter((item) => item.id !== application.id)]),
    updateApplication: (id, changes) => save(applications.map((item) => (item.id === id ? { ...item, ...changes } : item))),
    removeApplication: (id) => save(applications.filter((item) => item.id !== id)),
  }
}
