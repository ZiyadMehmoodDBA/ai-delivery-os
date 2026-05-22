import NextAuth from 'next-auth'
import Credentials from 'next-auth/providers/credentials'

const SEED_EMAIL    = process.env.SEED_USER_EMAIL    ?? 'admin@delivery.io'
const SEED_PASSWORD = process.env.SEED_USER_PASSWORD ?? 'password'

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email:    { label: 'Email',    type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (process.env.NODE_ENV !== 'development') return null
        if (
          credentials?.email    === SEED_EMAIL &&
          credentials?.password === SEED_PASSWORD
        ) {
          return { id: '1', name: 'Ziyad M.', email: SEED_EMAIL }
        }
        return null
      },
    }),
  ],
  pages: {
    signIn: '/login',
  },
  session: { strategy: 'jwt' },
})
