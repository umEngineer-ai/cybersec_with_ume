import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://cybersecwithume.tech"),
  title: {
    default: "CyberSec with Ume | Learn Cybersecurity",
    template: "%s | CyberSec with Ume",
  },
  description:
    "Learn cybersecurity from the ground up with clear, practical guides on online safety, ethical hacking, networking, and digital protection.",
  keywords: [
    "cybersecurity",
    "ethical hacking",
    "online safety",
    "network security",
    "cybersecurity for beginners",
  ],
  openGraph: {
    title: "CyberSec with Ume",
    description: "Learn cybersecurity. Understand threats. Stay protected.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
