import View, { meta, params } from "@/views/CaseStudyDetail";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => params("th");

export async function generateMetadata({ params: p }: Props) {
  return meta("th", (await p).slug);
}

export default async function Page({ params: p }: Props) {
  return <View lang="th" slug={(await p).slug} />;
}
