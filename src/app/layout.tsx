import "@/styles/globals.css";
import { Metadata, Viewport } from "next";
import { JetBrains_Mono } from "next/font/google";
import { headers } from "next/headers";
import clsx from "clsx";

import { Providers } from "./providers";

import { DeviceCheck } from "@/components/device-check";
import { getBangkokYear, getNextCelebrationDate } from "@/config/date";
import { fontJapanese, fontSans, fontThai } from "@/config/fonts";
import Footer from "@/components/footer";
import { buildAnniversaryMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export async function generateMetadata(): Promise<Metadata> {
  await headers();
  const activeYear = getBangkokYear(getNextCelebrationDate().getTime());

  return {
    metadataBase: new URL("https://chouxcream.ponlponl123.com"),
    referrer: "no-referrer",
    icons: { icon: "/favicon.ico" },
    ...buildAnniversaryMetadata(activeYear),
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "black" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      suppressHydrationWarning
      className={cn(
        "font-mono **:dark! left-0 top-0 w-dvw",
        jetbrainsMono.variable,
      )}
      lang="en"
    >
      <head />
      <body
        suppressHydrationWarning
        className={clsx(
          "min-h-screen text-foreground bg-background font-sans antialiased apply-custom-cursor left-0 top-0 w-dvw overflow-x-hidden",
          fontSans.variable,
          fontThai.variable,
          fontJapanese.variable,
        )}
        style={{
          scrollbarWidth: "thin",
        }}
      >
        <Providers themeProps={{ attribute: "class", defaultTheme: "dark" }}>
          <div className="relative flex flex-col min-h-screen">
            <DeviceCheck>{children}</DeviceCheck>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
