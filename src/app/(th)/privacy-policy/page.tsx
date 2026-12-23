import View, { meta } from "@/views/Policy";

export const generateMetadata = () => meta("th", "privacy");

export default function Page() {
  return <View lang="th" kind="privacy" />;
}
