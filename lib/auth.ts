import { AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { mockCredentials, mockUsers } from "@/lib/mockData";

export const authOptions: AuthOptions = {
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        const match = mockCredentials.find(
          (c) =>
            c.email === credentials.email &&
            c.password === credentials.password
        );

        if (!match) return null;

        const user = mockUsers.find((u) => u.id === match.userId);
        if (!user) return null;

        return { id: user.id, name: user.name, email: user.email };
      },
    }),
  ],
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as { id?: string }).id = token.id as string;
      }
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET || "ticktock-dev-secret-key-change-in-production",
};
