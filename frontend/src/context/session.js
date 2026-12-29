import { createContext, useContext } from 'react'
import { platforms } from '../data/platforms'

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

// The websites a student added, from the directory or with their own link.
export function useWebsites() {
  const { user, updateUser } = useSession()
  const own = user?.ownWebsites ?? []
  const saved = user?.platforms ?? {}
  const isAdded = (website) => Boolean(website.isOwn || saved[website.id]?.allowed)

  return {
    websites: [...own, ...platforms.filter(isAdded)],
    isAdded,
    // Adds a website from the directory, or removes it if it was already added.
    toggleWebsite: (website) => {
      if (website.isOwn) updateUser({ ownWebsites: own.filter((item) => item.id !== website.id) })
      else updateUser({ platforms: { ...saved, [website.id]: { ...saved[website.id], allowed: !isAdded(website) } } })
    },
    addOwnWebsite: (name, page) =>
      updateUser({ ownWebsites: [{ id: crypto.randomUUID(), name, page, about: 'Added by you', isOwn: true }, ...own] }),
  }
}

// The skills found in the resume. They are saved with the account when a student is logged in.
export function useResume() {
  const { user, updateUser, guestResume, setGuestResume } = useSession()
  return {
    resume: user?.resume ?? guestResume,
    setResume: (resume) => {
      setGuestResume(resume)
      if (user) updateUser({ resume })
    },
  }
}
