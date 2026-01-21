'use client';

import { useEffect, useState } from 'react';
import { ShoppingCart, Menu } from 'lucide-react';
import { useCartStore } from '@/store/cart';
import { cn } from '@/lib/utils';
import CartDrawer from '@/components/cart/CartDrawer';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { getTotalItems, toggleCart } = useCartStore();
  const totalItems = getTotalItems();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-background shadow-md'
          : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20 relative">
          {/* Shop Link - Left */}
          <div className="flex-shrink-0">
            <a
              href="#shop"
              className={cn(
                'text-sm font-medium transition-colors duration-300 hover:opacity-70',
                isScrolled ? 'text-foreground' : 'text-foreground'
              )}
            >
              Shop
            </a>
          </div>

          {/* Logo - Center */}
          <div className="absolute left-1/2 transform -translate-x-1/2">
            <h1
              className={cn(
                'text-xl md:text-2xl font-serif font-bold tracking-widest transition-colors duration-300',
                isScrolled ? 'text-foreground' : 'text-foreground'
              )}
            >
              REPLICA
            </h1>
          </div>

          {/* Cart Button - Right */}
          <div className="flex items-center space-x-2">
            <button
              onClick={toggleCart}
              className={cn(
                'relative p-2 transition-colors duration-300 hover:opacity-70 flex items-center gap-2',
                isScrolled ? 'text-foreground' : 'text-foreground'
              )}
              aria-label="Shopping cart"
            >
              <ShoppingCart className="w-5 h-5 md:w-6 md:h-6" />
              <span className="text-sm font-medium">
                Cart ({totalItems})
              </span>
            </button>

            {/* Mobile Menu Button */}
            <button
              className={cn(
                'md:hidden p-2 transition-colors duration-300',
                isScrolled ? 'text-foreground' : 'text-foreground'
              )}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden pb-4 border-t border-muted/20 mt-2 pt-4">
            <div className="flex flex-col space-y-3">
              <a
                href="#shop"
                className={cn(
                  'text-sm font-medium transition-colors duration-300 hover:opacity-70',
                  isScrolled ? 'text-foreground' : 'text-foreground'
                )}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Shop
              </a>
            </div>
          </div>
        )}
      </div>
      <CartDrawer />
    </nav>
  );
}

