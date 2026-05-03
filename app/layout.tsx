import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NAP Citation Checker — Fix Local SEO Inconsistencies",
  description: "Scan 50+ local directories for business name, address, and phone inconsistencies. Get a detailed fix list to boost your local SEO rankings."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="ba2228fb-59dd-4d4e-b044-b458feb9b493"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
