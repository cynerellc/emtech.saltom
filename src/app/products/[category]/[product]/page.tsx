import type { Metadata } from "next";
import { notFound } from "next/navigation";
import productsData from "@/data/products.json";
import type { ProductsData } from "@/types/product";
import { ProductDetailClient } from "./ProductDetailClient";
import { PageFaq } from "@/components/ui/PageFaq";
import { PRODUCTS_FAQ } from "@/lib/constants";

const data = productsData as ProductsData;

interface ProductPageProps {
  params: Promise<{ category: string; product: string }>;
}

export async function generateStaticParams() {
  const params: { category: string; product: string }[] = [];

  data.categories.forEach((cat) => {
    cat.products.forEach((prod) => {
      params.push({
        category: cat.id,
        product: prod.id,
      });
    });
  });

  return params;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { category: categorySlug, product: productSlug } = await params;

  const category = data.categories.find((c) => c.id === categorySlug);
  const product = category?.products.find((p) => p.id === productSlug);

  if (!category || !product) {
    return { title: "Product Not Found | Saltom Medical Equipment" };
  }

  return {
    title: `${product.name} | ${category.name} | Saltom Medical`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { category: categorySlug, product: productSlug } = await params;

  const category = data.categories.find((c) => c.id === categorySlug);
  const product = category?.products.find((p) => p.id === productSlug);

  if (!category || !product) {
    notFound();
  }

  // Related products: others from same category, excluding current
  const relatedProducts = category.products
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  return (
    <>
      <ProductDetailClient
        product={product}
        category={category}
        relatedProducts={relatedProducts}
      />
      <PageFaq
        items={PRODUCTS_FAQ}
        title="Product Questions"
        highlightWord="Questions"
        subtitle="Common questions about ordering, specifications, and delivery"
      />
    </>
  );
}
