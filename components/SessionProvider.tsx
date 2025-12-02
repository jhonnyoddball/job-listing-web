"use client";

import { SessionProvider as NextAuthSessionProvider } from "next-auth/react";

type Orops = {
  children: React.ReactNode;
  session: any;
};

export function SessionProvider({ children, session }: Orops) {
  return (
    <NextAuthSessionProvider session={session}>
      {children}
    </NextAuthSessionProvider>
  );
}
