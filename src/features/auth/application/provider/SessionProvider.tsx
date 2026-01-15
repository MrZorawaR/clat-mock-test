"use client";

import { SessionProvider as NextAuthSessionProvider } from "next-auth/react";
import { Toaster } from "sonner";

type Props = {
    children: React.ReactNode;
}

const SessionProvider = ({ children }: Props) => {
    return (
        <NextAuthSessionProvider>
            <Toaster></Toaster>
            {children}
        </NextAuthSessionProvider>
    );
};

export default SessionProvider;