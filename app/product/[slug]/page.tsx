import { notFound } from 'next/navigation';
import { PRODUCTS } from '@/lib/data';
import ProductDetail from '@/components/product/ProductDetail';

interface ProductPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = PRODUCTS.find((p) => p.slug === params.slug);

  if (!product) {
    notFound();
  }

  return <ProductDetail product={product} />;
}


