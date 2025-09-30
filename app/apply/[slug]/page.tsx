import ApplyPageClient from "../ApplyPageClient";

export default function ApplyPage({ params }: { params: { slug: string } }) {
  return <ApplyPageClient slug={params.slug} />;
}