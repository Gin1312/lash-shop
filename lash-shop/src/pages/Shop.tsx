import React, { useState, useEffect } from 'react';
import { Layout } from '@/components/Layout';
import { ProductCard } from '@/components/ProductCard';
import { PRODUCTS, CATEGORIES } from '@/data/products';
import { useLocation } from 'wouter';

export default function Shop() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const urlCategory = searchParams.get('category');
  
  const [activeCategory, setActiveCategory] = useState(urlCategory || 'All');
  const [sortBy, setSortBy] = useState('featured');

  useEffect(() => {
    if (urlCategory) {
      setActiveCategory(urlCategory);
    }
  }, [urlCategory]);

  let filteredProducts = PRODUCTS.filter(p => 
    activeCategory === 'All' ? true : p.category === activeCategory
  );

  if (sortBy === 'price-low') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'bestselling') {
    filteredProducts.sort((a, b) => (b.bestseller ? 1 : 0) - (a.bestseller ? 1 : 0));
  }

  return (
    <Layout>
      <div className="bg-secondary/30 py-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-4">Shop The Collection</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto font-light">
            Explore our full range of premium cluster lash sets, complete DIY kits, and accessories — quality you can feel, at prices that make sense.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row gap-12">
        {/* Sidebar */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="sticky top-28">
            <h3 className="uppercase tracking-widest text-xs font-bold mb-6 border-b border-border pb-4">Categories</h3>
            <ul className="flex flex-col gap-4">
              {CATEGORIES.map(cat => (
                <li key={cat}>
                  <button 
                    onClick={() => setActiveCategory(cat)}
                    className={`text-left text-sm transition-colors hover:text-primary ${
                      activeCategory === cat ? 'font-bold text-primary' : 'font-light text-muted-foreground'
                    }`}
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="flex justify-between items-center mb-8 pb-4 border-b border-border">
            <p className="text-sm text-muted-foreground font-light">
              Showing {filteredProducts.length} results
            </p>
            <div className="flex items-center gap-3">
              <span className="text-xs uppercase tracking-widest font-bold">Sort by</span>
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-sm bg-transparent border-none focus:outline-none focus:ring-0 cursor-pointer font-light"
              >
                <option value="featured">Featured</option>
                <option value="bestselling">Bestselling</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-20">
              <h3 className="font-serif text-2xl font-bold mb-2">No products found</h3>
              <p className="text-muted-foreground">Try changing your filters.</p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
