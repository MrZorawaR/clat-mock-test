// src/config/authOptions.ts
import { AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import { db } from "@/lib/db";
import { userModel } from "@/features/user/services/userModel";
import { eq } from "drizzle-orm";
import { hash, compare } from "bcrypt";
import { randomUUID } from "crypto";
import { ROLE_ENUM } from "@/features/user/domain/RolesType";

type SuperAdminConfig = {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phoneNo: string;
  state: string;
  city: string;
};

let superAdminConfig: SuperAdminConfig | null = null;
if (process.env.SUPERADMIN) {
  try {
    superAdminConfig = JSON.parse(process.env.SUPERADMIN) as SuperAdminConfig;
  } catch {
    superAdminConfig = null;
  }
}

export const authOptions: AuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        firstName: { label: "First Name", type: "text" },
        lastName: { label: "Last Name", type: "text" },
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
        phoneNo: { label: "Phone No", type: "text" },
        state: { label: "State", type: "text" },
        city: { label: "City", type: "text" },
        role: { label: "Role", type: "text" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;
        const email = credentials.email as string;
        const password = credentials.password as string;

        // --- SUPERADMIN (env) branch ---
        if (superAdminConfig && email === superAdminConfig.email) {
          // plain-check against SUPERADMIN password as you had before
          if (password !== superAdminConfig.password) return null;

          // find existing user
          const existingRows = await db
            .select()
            .from(userModel)
            .where(eq(userModel.email, email));
          let existing = existingRows[0] ?? null;

          const now = new Date();

          if (!existing) {
            const hashed = await hash(superAdminConfig.password, 10);
            const id = randomUUID();

            await db.insert(userModel).values({
              id,
              firstName: superAdminConfig.firstName,
              lastName: superAdminConfig.lastName,
              email: superAdminConfig.email,
              password: hashed,
              phoneNo: superAdminConfig.phoneNo,
              state: superAdminConfig.state,
              city: superAdminConfig.city,
              role: "superadmin",
              verified: true,
              createdAt: now,
              updatedAt: now,
            });

            existing = {
              id,
              firstName: superAdminConfig.firstName,
              lastName: superAdminConfig.lastName,
              email: superAdminConfig.email,
              password: hashed,
              phoneNo: superAdminConfig.phoneNo,
              state: superAdminConfig.state,
              city: superAdminConfig.city,
              role: "superadmin",
              verified: 1,
              createdAt: now,
              updatedAt: now,
            } as any;
          } else if (existing.role !== "superadmin") {
            await db
              .update(userModel)
              .set({ role: "superadmin", updatedAt: new Date() })
              .where(eq(userModel.id, existing.id));
            existing.role = "superadmin";
            existing.updatedAt = now as any;
          }

          return {
            id: existing.id as string,
            firstName: existing.firstName ?? "",
            lastName: existing.lastName ?? "",
            email: existing.email ?? "",
            phoneNo: existing.phoneNo ?? "",
            state: existing.state ?? "",
            city: existing.city ?? "",
            role:
              ROLE_ENUM[existing.role as keyof typeof ROLE_ENUM] ??
              ROLE_ENUM.superadmin,
          } as any;
        }

        // --- Normal credentials login ---
        const rows = await db
          .select()
          .from(userModel)
          .where(eq(userModel.email, email));
        const existing = rows[0] ?? null;
        if (!existing) return null;

        const isAdmin = existing.role === "admin";
        const hasEmptyPassword = !existing.password || existing.password === "";

        // Admin-first-time set password flow (if you want that behaviour)
        if (isAdmin && hasEmptyPassword) {
          if (!password) return null;
          const hashed = await hash(password, 10);
          await db
            .update(userModel)
            .set({ password: hashed, updatedAt: new Date() })
            .where(eq(userModel.id, existing.id));

          return {
            id: existing.id as string,
            firstName: existing.firstName ?? "",
            lastName: existing.lastName ?? "",
            email: existing.email ?? "",
            phoneNo: existing.phoneNo ?? "",
            state: existing.state ?? "",
            city: existing.city ?? "",
            role:
              ROLE_ENUM[existing.role as keyof typeof ROLE_ENUM] ??
              ROLE_ENUM.admin,
          } as any;
        }

        // Normal password check
        const valid = await compare(password, existing.password ?? "");
        if (!valid) return null;

        return {
          id: existing.id as string,
          firstName: existing.firstName ?? "",
          lastName: existing.lastName ?? "",
          email: existing.email ?? "",
          phoneNo: existing.phoneNo ?? "",
          state: existing.state ?? "",
          city: existing.city ?? "",
          role:
            ROLE_ENUM[existing.role as keyof typeof ROLE_ENUM] ??
            ROLE_ENUM.student,
        } as any;
      },
    }),

    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    }),
  ],

  session: {
    strategy: "jwt",
  },

  pages: {
    signIn: "/login",
  },

  callbacks: {
    // Google sign-in: ensure user exists in DB
    async signIn({ user, account }) {
      if (account?.provider === "google" && user?.email) {
        const email = user.email;
        // superadmin google mapping
        if (superAdminConfig && email === superAdminConfig.email) {
          const rows = await db
            .select()
            .from(userModel)
            .where(eq(userModel.email, email));
          const existing = rows[0] ?? null;
          const now = new Date();

          if (!existing) {
            const hashed = await hash(superAdminConfig.password, 10);
            await db.insert(userModel).values({
              id: randomUUID(),
              firstName: superAdminConfig.firstName,
              lastName: superAdminConfig.lastName,
              email: superAdminConfig.email,
              password: hashed,
              phoneNo: superAdminConfig.phoneNo,
              state: superAdminConfig.state,
              city: superAdminConfig.city,
              role: "superadmin",
              verified: true,
              createdAt: now,
              updatedAt: now,
            });
          } else if (existing.role !== "superadmin") {
            await db
              .update(userModel)
              .set({ role: "superadmin", updatedAt: new Date() })
              .where(eq(userModel.id, existing.id));
          }
          return true;
        }

        // Normal Google signup flow
        const rows = await db
          .select()
          .from(userModel)
          .where(eq(userModel.email, email));
        const existing = rows[0] ?? null;

        if (!existing) {
          const [firstName = "", ...rest] = (user.name ?? "").split(" ");
          const lastName = rest.join("");
          const now = new Date();
          await db.insert(userModel).values({
            id: randomUUID(),
            firstName,
            lastName,
            email,
            password: "", // empty for OAuth users
            phoneNo: "",
            state: "",
            city: "",
            role: "student",
            verified: false,
            createdAt: now,
            updatedAt: now,
          });
        }
      }
      return true;
    },

    // attach DB user props into JWT token
    async jwt({ token, user }) {
      if (user?.email) {
        const rows = await db
          .select()
          .from(userModel)
          .where(eq(userModel.email, user.email));
        const data = rows[0] ?? null;
        if (data) {
          token.id = data.id;
          token.firstName = data.firstName ?? "";
          token.lastName = data.lastName ?? "";
          token.email = data.email ?? "";
          token.phoneNo = data.phoneNo ?? "";
          token.state = data.state ?? "";
          token.city = data.city ?? "";
          token.role =
            ROLE_ENUM[data.role as keyof typeof ROLE_ENUM] ?? ROLE_ENUM.student;
          return token;
        }
      }

      if (superAdminConfig && token.email === superAdminConfig.email) {
        token.firstName = superAdminConfig.firstName;
        token.lastName = superAdminConfig.lastName;
        token.email = superAdminConfig.email;
        token.phoneNo = superAdminConfig.phoneNo;
        token.state = superAdminConfig.state;
        token.city = superAdminConfig.city;
        token.role = ROLE_ENUM.superadmin;
      }

      return token;
    },

    // expose token fields in session.user
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.firstName = token.firstName;
        session.user.lastName = token.lastName;
        session.user.email = token.email;
        session.user.phoneNo = token.phoneNo;
        session.user.state = token.state;
        session.user.city = token.city;
        session.user.role = token.role as any;
      }
      return session;
    },
  },

  secret: process.env.NEXTAUTH_SECRET,
};
