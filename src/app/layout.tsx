import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Public_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'Cornerstone Contractors - Honest & Reliable HVAC Service in Texas',
  description: 'Trusted by Texas homeowners for fast HVAC repairs, fair pricing, and dependable service. Built on trust, done right the first time.',
  keywords: ["HVAC repair, AC installation, heating services, emergency repairs, maintenance, Texas, contractors, home services, trusted, reliable"],
  openGraph: {
    "title": "Cornerstone Contractors - Honest & Reliable HVAC Service in Texas",
    "description": "Trusted by Texas homeowners for fast HVAC repairs, fair pricing, and dependable service.",
    "url": "https://www.cornerstonecontractors.com",
    "siteName": "Cornerstone Contractors",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/strict-young-male-builder-wearing-uniform-safety-helmet-raising-gas-wrench-white_141793-74714.jpg",
        "alt": "HVAC Technician working"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Cornerstone Contractors - Honest & Reliable HVAC Service in Texas",
    "description": "Trusted by Texas homeowners for fast HVAC repairs, fair pricing, and dependable service.",
    "images": [
      "http://img.b2bpic.net/free-photo/strict-young-male-builder-wearing-uniform-safety-helmet-raising-gas-wrench-white_141793-74714.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${publicSans.variable} ${inter.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
