import View, { meta } from "@/views/Policy";

export const generateMetadata = () => meta("en", "privacy");

export default function Page() {
  return <View lang="en" kind="privacy" />;
}
