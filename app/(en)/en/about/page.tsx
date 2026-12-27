import { ProfilePage } from "@/components/pages/ProfilePage";
import { profileMetadata } from "@/lib/metadata";

export const metadata = profileMetadata("en");

export default function Page() {
  return <ProfilePage lang="en" />;
}
