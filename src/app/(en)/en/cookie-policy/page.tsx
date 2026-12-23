import View, { meta } from "@/views/Policy";

export const generateMetadata = () => meta("en", "cookie");

export default function Page() {
  return <View lang="en" kind="cookie" />;
}
