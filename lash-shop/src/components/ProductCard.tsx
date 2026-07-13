import React from 'react';
import { Product } from '@/data/products';
import { Link } from 'wouter';
import { motion } from 'framer-motion';

export function ProductCard({ product, index = 0 }: { product: Product, index?: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group flex flex-col"
    >
      <Link href={`/shop/${product.id}`}>
        <div className="relative aspect-[4/5] overflow-hidden bg-muted cursor-pointer mb-4">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {product.bestseller && (
            <div className="absolute top-3 left-3 bg-foreground text-background text-[10px] font-bold uppercase tracking-wider px-2 py-1">
              Bestseller
            </div>
          )}
          <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
      </Link>
      
      <div className="flex flex-col gap-1">
        <p className="text-xs text-muted-foreground uppercase tracking-widest">{product.category}</p>
        <div className="flex justify-between items-center">
          <Link href={`/shop/${product.id}`}>
            <h3 className="font-serif text-lg font-medium cursor-pointer hover:text-primary transition-colors">{product.name}</h3>
          </Link>
          <p className="font-medium">{product.price} GHC</p>
        </div>
      </div>
    </motion.div>
  );
}
