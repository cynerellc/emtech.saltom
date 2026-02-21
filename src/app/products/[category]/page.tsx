import type { Metadata } from "next";
import { notFound } from "next/navigation";
import productsData from "@/data/products.json";
import type { ProductsData } from "@/types/product";
import { CategoryPageClient } from "./CategoryPageClient";
import { PageFaq } from "@/components/ui/PageFaq";
import { PRODUCTS_FAQ } from "@/lib/constants";

const data = productsData as ProductsData;

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  return data.categories.map((cat) => ({
    category: cat.id,
  }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category: categorySlug } = await params;
  const category = data.categories.find((c) => c.id === categorySlug);

  if (!category) {
    return { title: "Category Not Found | Saltom Medical Equipment" };
  }

  return {
    title: `${category.name} | Saltom Medical Equipment`,
    description: category.description,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category: categorySlug } = await params;
  const category = data.categories.find((c) => c.id === categorySlug);

  if (!category) {
    notFound();
  }

  // Get related categories (next 4 categories or wrap around)
  const currentIndex = data.categories.findIndex((c) => c.id === categorySlug);
  const relatedCategories = [];
  for (let i = 1; i <= 4; i++) {
    const idx = (currentIndex + i) % data.categories.length;
    relatedCategories.push(data.categories[idx]);
  }

  return (
    <>
      <CategoryPageClient
        category={category}
        relatedCategories={relatedCategories}
      />
      <PageFaq
        items={PRODUCTS_FAQ}
        title={`Questions About ${category.name}`}
        highlightWord={category.name}
        subtitle={`Common questions about our ${category.name.toLowerCase()} products and ordering`}
      />
    </>
  );
}
