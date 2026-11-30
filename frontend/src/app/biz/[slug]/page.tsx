import { redirect } from 'next/navigation';

export default async function LegacyBizRedirect({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  redirect(`/${slug}`);
}
