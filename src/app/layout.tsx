import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "TSS Engineering — Solar, HVAC & Generator Installation | Hyderabad, Pakistan",
    template: "%s | TSS Engineering",
  },
  description:
    "Hyderabad's trusted partner for solar panel installation, HVAC systems, and generator services. 150+ projects delivered with certified engineers.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://tss-eng.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "TSS Engineering",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
