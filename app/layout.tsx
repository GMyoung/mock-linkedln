import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;
  return {
    title: "Harvey Yang | LinkedIn Home",
    description: "Harvey Yang's interactive professional network feed with original people, companies, stories, and working menus.",
    icons: {
      icon: "/images/harvey-avatar.jpg",
      shortcut: "/images/harvey-avatar.jpg",
    },
    openGraph: {
      title: "Harvey Yang | Professional Network Feed",
      description: "A high-fidelity interactive professional network home feed.",
      type: "website",
      images: [{ url: `${origin}/og.png`, width: 1693, height: 929, alt: "Harvey Yang professional network feed" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Harvey Yang | Professional Network Feed",
      description: "A high-fidelity interactive professional network home feed.",
      images: [`${origin}/og.png`],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
