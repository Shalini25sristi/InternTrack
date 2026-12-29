// Accounts are saved in this browser until the backend is ready.
// The password itself is never saved, only a salted hash that cannot be turned back into it.
const accountsKey = 'interntrack-accounts'
const sessionKey = 'interntrack-session'
// Used by the first demo login, which had no password.
const demoKey = 'interntrack-user'

const toHex = (bytes) => Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('')
const fromHex = (hex) => Uint8Array.from(hex.match(/../g), (pair) => parseInt(pair, 16))

async function hashPassword(password, salt) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits'])
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: fromHex(salt), iterations: 600000 }, key, 256)
  return toHex(new Uint8Array(bits))
}

function readAccounts() {
  try {
    return JSON.parse(localStorage.getItem(accountsKey)) ?? []
  } catch {
    return []
  }
}

const writeAccounts = (accounts) => localStorage.setItem(accountsKey, JSON.stringify(accounts))
const idOf = (role, email) => `${role}:${email.trim().toLowerCase()}`

// Keeps the profile a student already filled in with the demo login.
function readDemoProfile(id) {
  try {
    const profile = JSON.parse(localStorage.getItem(demoKey))
    return profile && idOf(profile.role, profile.email) === id ? profile : {}
  } catch {
    return {}
  }
}

// The rest of the app never needs the salt or the hash.
function withoutSecrets({ salt: _salt, hash: _hash, ...user }) {
  return user
}

export function readLoggedInUser() {
  const id = localStorage.getItem(sessionKey)
  const account = readAccounts().find((item) => item.id === id)
  return account ? withoutSecrets(account) : null
}

export async function createAccount(role, { password, ...details }) {
  if (password.length < 8) throw new Error('Use a password with at least 8 characters.')

  const id = idOf(role, details.email)
  if (readAccounts().some((account) => account.id === id)) {
    throw new Error(`A ${role} account with this email already exists. Log in instead.`)
  }

  const salt = toHex(crypto.getRandomValues(new Uint8Array(16)))
  const hash = await hashPassword(password, salt)
  const account = { ...readDemoProfile(id), ...details, id, role, email: details.email.trim(), applications: [], salt, hash }
  if (role === 'mentor') account.mentorId = `MEN-${toHex(crypto.getRandomValues(new Uint8Array(3))).toUpperCase()}`

  writeAccounts([...readAccounts(), account])
  localStorage.setItem(sessionKey, id)
  localStorage.removeItem(demoKey)
  return withoutSecrets(account)
}

export async function checkLogin(role, { email, password }) {
  const account = readAccounts().find((item) => item.id === idOf(role, email))
  if (!account) throw new Error(`There is no ${role} account with this email in this browser. Create one first.`)
  if ((await hashPassword(password, account.salt)) !== account.hash) throw new Error('That password is not correct. Try again.')

  localStorage.setItem(sessionKey, account.id)
  return withoutSecrets(account)
}

export function saveUser(user) {
  writeAccounts(readAccounts().map((account) => (account.id === user.id ? { ...account, ...user } : account)))
}

export function endSession() {
  localStorage.removeItem(sessionKey)
}

export function deleteAccount(id) {
  writeAccounts(readAccounts().filter((account) => account.id !== id))
  endSession()
}
