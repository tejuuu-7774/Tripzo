import { notFound } from "next/navigation";
import { hasProductPage, ProductPage } from "@/components/product/product-page";

export default async function CatchAllPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  if (!hasProductPage(slug[0] ?? "")) notFound();
  return <ProductPage slug={slug} />;
}
