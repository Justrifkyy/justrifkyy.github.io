import { ProfilePage } from "@/components/pages/ProfilePage";
import { profileMetadata } from "@/lib/metadata";

export const metadata = profileMetadata("id");

export default function Page() {
  return <ProfilePage lang="id" />;
}
