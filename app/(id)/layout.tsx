import { RootDocument } from "@/components/layout/RootDocument";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="id">{children}</RootDocument>;
}
