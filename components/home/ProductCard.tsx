'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Product } from '@/lib/data';
import { useCartStore } from '@/store/cart';
import Button from '@/components/ui/Button';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToBag = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
  };

  return (
    <Link
      href={`/product/${product.slug}`}
      className="group block"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-square bg-muted/10 overflow-hidden mb-4">
        {/* Placeholder Image */}
        <div className="w-full h-full flex items-center justify-center bg-background">
          <span className="text-muted text-sm font-mono">{product.name}</span>
        </div>
        
        {/* Add to Bag Button - Appears on Hover */}
        <div
          className={`absolute inset-0 bg-black/60 flex items-center justify-center transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <Button
            onClick={handleAddToBag}
            variant="primary"
            className="bg-background text-foreground hover:bg-foreground hover:text-background"
          >
            Add to Bag
          </Button>
        </div>
      </div>
      
      {/* Product Info */}
      <div>
        <h3 className="font-serif text-lg font-medium text-foreground mb-1">
          {product.name}
        </h3>
        <p className="font-mono text-sm text-muted">
          ${product.price.toFixed(2)}
        </p>
      </div>
    </Link>
  );
}

