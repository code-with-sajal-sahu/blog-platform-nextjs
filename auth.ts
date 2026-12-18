import NextAuth from "next-auth";
import GithubProvider from "next-auth/providers/github"
import GoogleProvider from "next-auth/providers/google"
import FacebookProvider from "next-auth/providers/facebook"
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "./lib/prisma";
import { AdapterUser } from "next-auth/adapters";

const generateUserName = (_name: string, email: string) => {
  // const baseName = email.split("@")[0].toLowerCase().replace(/[^a-z0-9]/g, "");
  // return `${baseName}-${Date.now().toString(36)}`;
  const baseName = email.split("@")[0].toLowerCase();

  return baseName;
};

const adapter = PrismaAdapter(prisma);
const customAdapter = {
  ...adapter,

  createUser: async ({id, ...user}: AdapterUser) => {
    return prisma.user.create({
      data: {
        ...user,
        userName: generateUserName(user.name!, user.email),
      },
    });
  },
};
export const {
  handlers,
  auth,
  signIn,
  signOut,
} = NextAuth({
  // adapter: PrismaAdapter(prisma),
  adapter: customAdapter,

  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    GithubProvider({
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    }),
    FacebookProvider({
      clientId: process.env.FACEBOOK_ID!,
      clientSecret: process.env.FACEBOOK_SECRET!,
    }),
  ],

  session: {
    strategy: "database",
  },

  callbacks: {
    async session({ session, user }) {
      if (session.user) {
        session.user.userName = user.userName;
      }

      return session;
    },
  },
});