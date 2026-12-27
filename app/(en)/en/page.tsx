import HomePage from "@/components/pages/HomePage";
import { JsonLd } from "@/components/ui/JsonLd";
import { homeMetadata } from "@/lib/metadata";
import { homeSchema } from "@/lib/schema";

export const metadata = homeMetadata("en");

export default function Page() {
  return (
    <>
      <JsonLd data={homeSchema("en")} />
      <HomePage />
    </>
  );
}
