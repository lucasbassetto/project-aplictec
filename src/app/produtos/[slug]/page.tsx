import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { products, findProductBySlug, getIcon } from "@/data/products";
import ProductDetailClient from "./product-detail-client";

interface PageParams {
  params: { slug: string };
}

export function generateStaticParams(): Array<{ slug: string }> {
  return products.map((product) => ({ slug: product.slug }));
}

export function generateMetadata({ params }: PageParams): Metadata {
  const product = findProductBySlug(params.slug);
  if (!product) {
    return { title: "Produto não encontrado | Aplic Tec" };
  }
  return {
    title: `${product.name} | Aplic Tec Agrotecnologias`,
    description: product.details.descricao,
    openGraph: {
      title: `${product.name} | Aplic Tec Agrotecnologias`,
      description: product.details.descricao,
      type: "website",
      locale: "pt_BR",
      images: [{ url: product.image, alt: product.name }],
    },
  };
}

export default function ProductDetailPage({ params }: PageParams) {
  const product = findProductBySlug(params.slug);
  if (!product) {
    notFound();
  }
  return (
    <>
      <Header />
      <ProductDetailClient product={product} />
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
