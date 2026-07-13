import React, { useState } from 'react';
import { useParams, useLocation, Link } from 'wouter';
import { Layout } from '@/components/Layout';
import { ProductCard } from '@/components/ProductCard';
import { PRODUCTS } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { Minus, Plus, ShoppingBag, ArrowLeft, Check } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProductDetail() {
  const { id } = useParams();
  const [, setLocation] = useLocation();
  const { addToCart } = useCart();
  
  const product = PRODUCTS.find(p => p.id === id);
  const relatedProducts = PRODUCTS.filter(p => p.category === product?.category && p.id !== product?.id).slice(0, 4);
  
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  if (!product) {
    return (
      <Layout>
        <div className="py-32 text-center">
          <h1 className="font-serif text-4xl mb-4">Product Not Found</h1>
          <Link href="/shop">
            <button className="bg-primary text-primary-foreground px-8 py-3 uppercase tracking-widest text-sm font-bold">
              Back to Shop
            </button>
          </Link>
        </div>
      </Layout>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-6 py-12">
        <button 
          onClick={() => window.history.back()} 
          className="flex items-center gap-2 text-sm uppercase tracking-widest font-bold text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft size={16} /> Back
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
          {/* Image Gallery */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="aspect-[4/5] bg-muted relative"
          >
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
            {product.bestseller && (
              <div className="absolute top-4 left-4 bg-foreground text-background text-xs font-bold uppercase tracking-widest px-3 py-1">
                Bestseller
              </div>
            )}
          </motion.div>

          {/* Details */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col pt-4 md:pt-10"
          >
            <p className="text-sm text-primary uppercase tracking-widest font-bold mb-2">{product.category}</p>
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">{product.name}</h1>
            <p className="text-2xl font-light mb-6">{product.price} GHC</p>
            
            <p className="text-muted-foreground font-light leading-relaxed mb-8">
              {product.description}
            </p>

            <ul className="mb-10 space-y-2">
              {product.details.map((detail, idx) => (
                <li key={idx} className="flex items-center gap-3 text-sm font-light">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  {detail}
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-4 mb-8 mt-auto">
              <div className="flex items-center border border-border h-14">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 h-full hover:bg-muted transition-colors flex items-center justify-center"
                >
                  <Minus size={16} />
                </button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 h-full hover:bg-muted transition-colors flex items-center justify-center"
                >
                  <Plus size={16} />
                </button>
              </div>
              
              <button 
                onClick={handleAddToCart}
                className={`flex-1 h-14 uppercase tracking-widest text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                  isAdded 
                    ? 'bg-secondary text-secondary-foreground' 
                    : 'bg-primary hover:bg-primary/90 text-primary-foreground hover:scale-[1.02]'
                }`}
              >
                {isAdded ? (
                  <><Check size={18} /> Added to Cart</>
                ) : (
                  <><ShoppingBag size={18} /> Add to Cart</>
                )}
              </button>
            </div>
            
            <div className="text-sm font-light text-muted-foreground flex gap-4 pt-6 border-t border-border">
              <span>Free delivery over 150 GHC</span>
              <span>•</span>
              <span>Premium quality</span>
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-32">
            <h2 className="font-serif text-3xl font-bold mb-10 text-center">You May Also Love</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
              {relatedProducts.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
