export type UserRole = 'general' | 'admin'
export type UserStatus = 'Active' | 'Inactive'

export type UserProfile = {
  displayName: string
  password: string
  role: UserRole
  status: UserStatus
  username: string
}

export const dummyUsers: UserProfile[] = [
  {
    displayName: 'General User',
    password: 'password',
    role: 'general',
    status: 'Active',
    username: 'general.user',
  },
  {
    displayName: 'Admin User',
    password: 'password',
    role: 'admin',
    status: 'Active',
    username: 'admin.user',
  },
  {
    displayName: 'Test User',
    password: 'password',
    role: 'admin',
    status: 'Inactive',
    username: 'test.user',
  },
]

export function getRoleLabel(role: UserRole) {
  return role === 'admin' ? 'Admin user' : 'General user'
}

export function getUserStatusTone(status: UserStatus) {
  return status === 'Active' ? 'successMedium' : 'errorMedium'
}

export function authenticateDummyUser(username: string, password: string) {
  return dummyUsers.find(
    (user) =>
      user.username.toLowerCase() === username.trim().toLowerCase() &&
      user.password === password,
  )
}
