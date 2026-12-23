import View, { meta, params } from "@/views/CaseStudyDetail";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => params("en");

export async function generateMetadata({ params: p }: Props) {
  return meta("en", (await p).slug);
}

export default async function Page({ params: p }: Props) {
  return <View lang="en" slug={(await p).slug} />;
}
