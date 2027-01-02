import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import NextTopLoader from "nextjs-toploader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import {
  feedAlternates,
  sharedOpenGraph,
  siteDescription,
  siteName,
  siteUrl,
} from "@/lib/site";
import { AppProvider } from "@/providers/AppProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

/**
 * Match the browser's theme colour to the user's
 * preferred system colour scheme.
 */
export const viewport: Viewport = {
  themeColor: [
    {
      media: "(prefers-color-scheme: light)",
      color: "#f8fafc",
    },
    {
      media: "(prefers-color-scheme: dark)",
      color: "#0f172a",
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },
  alternates: feedAlternates,
  description: siteDescription,
  openGraph: sharedOpenGraph,
  twitter: { card: "summary_large_image" },
};
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning is used byt next-themes
    <html
      lang="en-GB"
      className={`${geistSans.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col font-sans">
        <AppProvider>
          <NextTopLoader
            showSpinner={false}
            color="var(--primary)"
            height={2}
          />
          <SiteHeader />
          <main id="main">
            {children}
          </main>
          <SiteFooter />
        </AppProvider>
      </body>
    </html>
  );
}
