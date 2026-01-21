'use client';

import { Product } from '@/lib/data';
import { useCartStore } from '@/store/cart';
import Button from '@/components/ui/Button';
import ProvenanceBox from './ProvenanceBox';
import NotesPyramid from './NotesPyramid';

interface ProductDetailProps {
  product: Product;
}

export default function ProductDetail({ product }: ProductDetailProps) {
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = () => {
    addItem(product);
  };

  return (
    <main className="min-h-screen bg-background pt-16 md:pt-20">
      <div className="flex flex-col md:flex-row h-[calc(100vh-4rem)] md:h-[calc(100vh-5rem)]">
        {/* Left: Fixed Image */}
        <div className="w-full md:w-1/2 h-64 md:h-full bg-muted/10 flex items-center justify-center sticky top-16 md:top-20">
          <div className="w-full h-full flex items-center justify-center bg-background">
            <span className="text-muted text-lg font-mono">{product.name}</span>
          </div>
        </div>

        {/* Right: Scrollable Details */}
        <div className="w-full md:w-1/2 overflow-y-auto">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
            {/* Header: Name & Price */}
            <div className="mb-8">
              <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4 tracking-wider">
                {product.name}
              </h1>
              <p className="font-mono text-2xl text-foreground">
                ${product.price.toFixed(2)}
              </p>
            </div>

            {/* Provenance Box */}
            <div className="mb-8">
              <ProvenanceBox tagline={product.tagline} scentFamily={product.scent_family} />
            </div>

            {/* Notes Pyramid */}
            <div className="mb-12">
              <NotesPyramid notes={product.notes} />
            </div>

            {/* Add to Cart Button - Desktop */}
            <div className="hidden md:block">
              <Button
                onClick={handleAddToCart}
                variant="primary"
                size="lg"
                className="w-full"
              >
                Add to Cart
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Add to Cart Button - Mobile */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-background border-t border-muted/20 p-4 z-40">
        <Button
          onClick={handleAddToCart}
          variant="primary"
          size="lg"
          className="w-full"
        >
          Add to Cart
        </Button>
      </div>
    </main>
  );
}


