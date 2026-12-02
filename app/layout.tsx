import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

import { SignOutButton } from "@/components/auth/sign-out-button";
import { createClient } from "@/lib/supabase/server";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: "Tähtajad ühes kohas",
  description: "Pane kirja oma koolitööd ja tähtajad ning näe, mis on järgmisena vaja valmis saada.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  // Show the email and the sign-out button only to a signed-in user.
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <html lang="et" className={`${geistSans.variable} antialiased`}>
      <body className="min-h-screen font-sans text-base">
        <header className="border-b border-border bg-surface">
          <div className="mx-auto flex max-w-[680px] items-center justify-between gap-4 px-4 py-4">
            <p className="text-lg font-semibold">Tähtajad ühes kohas</p>
            {user ? (
              <div className="flex min-w-0 items-center gap-3">
                <span className="hidden min-w-0 truncate text-sm text-muted sm:inline">{user.email}</span>
                <SignOutButton />
              </div>
            ) : null}
          </div>
        </header>
        <main className="mx-auto max-w-[680px] px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
