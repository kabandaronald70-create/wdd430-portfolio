// auth.ts
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { z } from "zod";
import bcrypt from "bcryptjs";
import { authConfig } from "./auth.config";

// For this activity, we are simulating a single owner account.
// In a real app, you would query your database here.
const OWNER_EMAIL = "owner@example.com";

// IMPORTANT: This hash is for the password "password123".
// If you want a different password, generate a new hash using:
// node -e "console.log(require('bcryptjs').hashSync('YOUR_PASSWORD_HERE', 10))"
const OWNER_PASSWORD_HASH =
  "$2b$10$ah1z6.wA7HYKCkde/G5vd.TSy5q55WxJYEqYqbR3V0o6wCkAlCH0C";

// CHANGED: Added 'handlers' to the export
export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      async authorize(credentials) {
        const parsed = z
          .object({ email: z.string().email(), password: z.string().min(6) })
          .safeParse(credentials);

        if (!parsed.success) return null;

        const { email, password } = parsed.data;

        // Simulated owner check
        if (email !== OWNER_EMAIL) return null;

        const passwordsMatch = await bcrypt.compare(
          password,
          OWNER_PASSWORD_HASH,
        );
        if (passwordsMatch) {
          return { id: "1", name: "Owner", email: OWNER_EMAIL };
        }

        return null;
      },
    }),
  ],
});
