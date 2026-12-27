import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { fontVariables } from "@/lib/fonts";

export const metadata: Metadata = {
  title: "404 | Rifky",
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <html lang="id" className={fontVariables}>
      <body className="min-h-screen bg-paper text-ink flex items-center justify-center p-6">
        <main className="border-4 border-ink shadow-brutal-lg bg-primary p-8 md:p-12 max-w-xl">
          <h1 className="font-display font-black text-4xl uppercase mb-4">Halaman tidak ditemukan</h1>
          <p className="font-body text-lg mb-6">
            Alamat ini tidak ada atau sudah dipindah. <span lang="en">This page does not exist.</span>
          </p>
          <p className="font-mono font-bold flex flex-wrap gap-6 underline underline-offset-4">
            <Link href="/">Beranda</Link>
            <Link href="/en" lang="en">
              Home (English)
            </Link>
          </p>
        </main>
      </body>
    </html>
  );
}
