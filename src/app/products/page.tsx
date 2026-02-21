import type { Metadata } from "next";
import productsData from "@/data/products.json";
import type { ProductsData } from "@/types/product";
import { ProductsPageClient } from "./ProductsPageClient";
import { PageFaq } from "@/components/ui/PageFaq";
import { PRODUCTS_FAQ } from "@/lib/constants";

const data = productsData as ProductsData;

export const metadata: Metadata = {
  title: "Products | Saltom Medical Equipment",
  description:
    "Browse our comprehensive range of 2,500+ medical products across 25 categories — from surgical disposables to hospital furniture. Quality medical supplies at economic prices.",
};

export default function ProductsPage() {
  return (
    <>
      <ProductsPageClient categories={data.categories} />
      <PageFaq
        items={PRODUCTS_FAQ}
        title="Questions About Our Products"
        highlightWord="Products"
        subtitle="Everything you need to know about ordering medical supplies"
      />
    </>
  );
}
