import type { Access } from 'payload'
import type { User } from '@/payload-types'

export const isAdmin: Access<User> = ({ req: { user } }) => {
  // Return true if user has admin role
  return Boolean(user?.role === 'admin')
}
