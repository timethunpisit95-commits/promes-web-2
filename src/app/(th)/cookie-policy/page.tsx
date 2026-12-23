import View, { meta } from "@/views/Policy";

export const generateMetadata = () => meta("th", "cookie");

export default function Page() {
  return <View lang="th" kind="cookie" />;
}
