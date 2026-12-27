import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

interface Crumb {
  name: string;
  path?: string;
}

/** Navbar, breadcrumb and footer for every page except the home page. */
export const PageShell = ({ crumbs, children }: { crumbs: Crumb[]; children: React.ReactNode }) => (
  <div className="min-h-screen flex flex-col bg-paper text-ink overflow-x-clip">
    <Navbar />
    <main className="flex-1 w-full max-w-[1080px] mx-auto px-4 md:px-8 py-10 md:py-16">
      <nav aria-label="Breadcrumb" className="mb-8">
        <ol className="flex flex-wrap gap-2 font-mono text-xs font-bold uppercase">
          {crumbs.map((crumb, index) => (
            <li key={crumb.name} className="flex gap-2">
              {index > 0 && <span aria-hidden="true">/</span>}
              {crumb.path ? (
                <Link href={crumb.path} className="underline underline-offset-4 hover:bg-primary">
                  {crumb.name}
                </Link>
              ) : (
                <span aria-current="page">{crumb.name}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      {children}
    </main>
    <Footer />
  </div>
);
