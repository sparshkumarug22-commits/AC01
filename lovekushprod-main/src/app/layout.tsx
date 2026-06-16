import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "@/styles/globals.css";
import { AuthProvider } from "@/lib/auth-context";
import { Toaster } from "sonner";
import { CustomCursor } from "@/components/ui/custom-cursor";
import { SmoothScroll } from "@/components/animations/smooth-scroll";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Lovekush Productions — Cinematic Video Editing",
    template: "%s | Lovekush Productions",
  },
  description:
    "Premium video editing studio crafting cinematic brand films, music videos, social reels, and commercial content that moves audiences.",
  keywords: [
    "video editor",
    "brand film",
    "music video",
    "color grading",
    "motion graphics",
    "Lovekush Productions",
  ],
  authors: [{ name: "Lovekush Productions" }],
  creator: "Lovekush Productions",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: process.env.NEXT_PUBLIC_APP_URL,
    title: "Lovekush Productions — Cinematic Video Editing",
    description:
      "Premium video editing studio crafting cinematic content that moves audiences.",
    siteName: "Lovekush Productions",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Lovekush Productions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lovekush Productions",
    description: "Premium video editing studio.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="bg-bg text-white antialiased">
        <AuthProvider>
          <SmoothScroll>
            <CustomCursor />
            {children}
            <Toaster
              theme="dark"
              toastOptions={{
                style: {
                  background: "#1A1A1A",
                  border: "1px solid rgba(255,255,255,0.08)",
                  color: "#fff",
                },
              }}
            />
          </SmoothScroll>
        </AuthProvider>
      </body>
    </html>
  );
}
