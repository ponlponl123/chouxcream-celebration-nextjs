import "@/styles/globals.css";
import { Metadata, Viewport } from "next";
import { JetBrains_Mono } from "next/font/google";
import clsx from "clsx";

import { Providers } from "./providers";

import { DeviceCheck } from "@/components/device-check";
import { videoUrl } from "@/config/media";
import { siteConfig } from "@/config/site";
import { fontJapanese, fontSans, fontThai } from "@/config/fonts";
import Footer from "@/components/footer";
import { cn } from "@/lib/utils";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  referrer: "no-referrer",
  title: {
    default: siteConfig.name,
    template: `%s - ${siteConfig.template}`,
  },
  description: siteConfig.description,
  icons: {
    icon: "/favicon.ico",
  },
};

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
      <head>
        <link
          as="video"
          href={videoUrl("Comp%203.mp4")}
          rel="preload"
          type="video/mp4"
        />
      </head>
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
