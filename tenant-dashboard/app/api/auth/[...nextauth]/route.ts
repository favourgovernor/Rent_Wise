import NextAuth from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
//import { db } from '@/db';
//import { users } from '../../../../db/schema';
import { eq } from 'drizzle-orm';
import bcrypt from 'bcryptjs';
import { db, users } from '@/app/db';

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials, req) {
        // Check if credentials exist
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        try {
          // Find user by email from your database
          const userResult = await db.select()
            .from(users)
            .where(eq(users.email, credentials.email))
            .limit(1);

          const user = userResult[0];

          // If no user found
          if (!user) {
            return null;
          }

          // Verify password
          const isValid = await bcrypt.compare(credentials.password, user.password);

          // If password is invalid
          if (!isValid) {
            return null;
          }

          // Return user object (excluding password)
          return {
            id: user.id.toString(),
            email: user.email,
            name: user.name,
            role: user.role || 'tenant',
          };
        } catch (error) {
          console.error('Authorization error:', error);
          return null;
        }
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as string;
      }
      return session;
    }
  },
  pages: {
    signIn: '/login',  // Adjust this to your actual login page path
  },
  session: {
    strategy: 'jwt',
  },
  secret: process.env.NEXTAUTH_SECRET,
});

export { handler as GET, handler as POST };