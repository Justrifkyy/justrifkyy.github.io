import "@/app/globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { NoiseOverlay } from "@/components/ui/NoiseOverlay";
import { fontVariables } from "@/lib/fonts";
import type { Language } from "@/lib/site";

/** Shared document shell for the Indonesian and English root layouts. */
export const RootDocument = ({ lang, children }: { lang: Language; children: React.ReactNode }) => (
  <html suppressHydrationWarning lang={lang} className={`${fontVariables} scroll-smooth`}>
    <body
      suppressHydrationWarning
      className="min-h-screen bg-paper text-ink font-body selection:bg-primary selection:text-ink antialiased"
    >
      <LanguageProvider lang={lang}>
        <SmoothScrollProvider>
          <ScrollProgress />
          <CustomCursor />
          <NoiseOverlay />
          {children}
        </SmoothScrollProvider>
      </LanguageProvider>
    </body>
  </html>
);
