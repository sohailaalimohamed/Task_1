import type { Metadata } from "next";
import Link from "next/link";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"),
  title: {
    default: "CreatorHub — Make your next idea matter",
    template: "%s | CreatorHub",
  },
  description: "A home for independent creators to learn, share, and grow.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <NuqsAdapter>
        <div className="site-shell">
          <header className="site-header">
            <Link className="brand" href="/" aria-label="CreatorHub home">
              <span className="brand-mark">c</span><span>creator<span className="brand-light">hub</span></span>
            </Link>
            <nav className="main-nav" aria-label="Main navigation">
              <Link href="/">Explore</Link><Link href="/blog">Journal</Link><Link href="/about">About</Link>
            </nav>
            <Link className="header-cta" href="/dashboard">Open dashboard <span aria-hidden="true">↗</span></Link>
          </header>
          <main className="site-main">{children}</main>
          <footer className="site-footer">
            <Link className="brand footer-brand" href="/"><span className="brand-mark">c</span><span>creator<span className="brand-light">hub</span></span></Link>
            <p>A little more room for your ideas.</p>
            <span>© 2025 CreatorHub</span>
          </footer>
        </div>
        </NuqsAdapter>
      </body>
    </html>
  );
}
