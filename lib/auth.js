import crypto from "crypto";
import GoogleProvider from "next-auth/providers/google";

export const googleEnabled = () =>
  Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);

const fallbackSecret = crypto.randomBytes(32).toString("hex");

export const authOptions = {
  secret: process.env.NEXTAUTH_SECRET || fallbackSecret,
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
  providers: [
    ...(googleEnabled()
      ? [GoogleProvider({
          clientId: process.env.GOOGLE_CLIENT_ID,
          clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        })]
      : []),
  ],
};