'use client';

import { PRODUCTS } from '@/lib/data';
import ProductCard from './ProductCard';

export default function CollectionGrid() {
  return (
    <section id="shop" className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-12 text-center tracking-wider">
          Collection
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}


