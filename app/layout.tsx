import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CodingPro — Best Industry-Ready B.Tech, BCA & MBA Programs in India",
  description: "UGC approved B.Tech, BCA & Executive MBA with IIT-IIM curriculum, AI learning tools, guaranteed internships from Year 2, and 98% placement rate across 15+ states.",
  keywords: "BTech India, BCA program, Executive MBA, UGC approved college, AI campus, IIT IIM curriculum, coding education",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>{children}</body>
    </html>
  );
}
