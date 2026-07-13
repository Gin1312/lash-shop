import React from 'react';
import { Layout } from '@/components/Layout';
import { useCart } from '@/context/CartContext';
import { Link } from 'wouter';
import { Minus, Plus, X, ArrowRight, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Cart() {
  const { items, removeFromCart, updateQuantity, subtotal, totalItems } = useCart();

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-20 min-h-[70vh]">
        <h1 className="font-serif text-4xl md:text-5xl font-bold mb-10 text-center">Your Bag</h1>

        {items.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-6">
              <ShoppingBag size={32} className="text-muted-foreground" />
            </div>
            <h2 className="font-serif text-2xl font-bold mb-4">Your bag is empty</h2>
            <p className="text-muted-foreground font-light mb-8 max-w-md">
              Looks like you haven't added any lashes to your bag yet. 
              Let's find your perfect style.
            </p>
            <Link href="/shop">
              <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 uppercase tracking-widest text-sm font-bold transition-transform hover:scale-[1.02]">
                Start Shopping
              </button>
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            <div className="lg:col-span-2">
              <div className="hidden md:grid grid-cols-6 gap-4 border-b border-border pb-4 mb-6 text-xs uppercase tracking-widest font-bold text-muted-foreground">
                <div className="col-span-3">Product</div>
                <div className="col-span-1 text-center">Price</div>
                <div className="col-span-1 text-center">Quantity</div>
                <div className="col-span-1 text-right">Total</div>
              </div>

              <AnimatePresence>
                {items.map((item) => (
                  <motion.div 
                    key={item.product.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    className="grid grid-cols-1 md:grid-cols-6 gap-4 md:items-center py-6 border-b border-border relative"
                  >
                    {/* Mobile Remove */}
                    <button 
                      onClick={() => removeFromCart(item.product.id)}
                      className="absolute top-6 right-0 md:hidden p-2 text-muted-foreground hover:text-destructive transition-colors"
                    >
                      <X size={18} />
                    </button>

                    <div className="col-span-3 flex gap-6">
                      <div className="w-24 h-32 bg-muted flex-shrink-0">
                        <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex flex-col justify-center">
                        <p className="text-xs uppercase tracking-widest text-primary font-bold mb-1">{item.product.category}</p>
                        <Link href={`/shop/${item.product.id}`}>
                          <h3 className="font-serif text-xl font-bold hover:text-primary transition-colors cursor-pointer">{item.product.name}</h3>
                        </Link>
                        {/* Mobile Price */}
                        <p className="md:hidden mt-2 font-light">{item.product.price} GHC</p>
                      </div>
                    </div>

                    <div className="col-span-1 hidden md:block text-center font-light">
                      {item.product.price} GHC
                    </div>

                    <div className="col-span-1 flex items-center md:justify-center mt-4 md:mt-0">
                      <div className="flex items-center border border-border">
                        <button 
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="px-3 py-2 hover:bg-muted transition-colors"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="px-3 py-2 hover:bg-muted transition-colors"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>

                    <div className="col-span-1 hidden md:flex items-center justify-end gap-4">
                      <span className="font-medium">{item.product.price * item.quantity} GHC</span>
                      <button 
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-muted-foreground hover:text-destructive transition-colors p-2 -mr-2"
                      >
                        <X size={18} />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-secondary/30 p-8">
                <h3 className="font-serif text-2xl font-bold mb-6">Order Summary</h3>
                
                <div className="space-y-4 text-sm font-light mb-6 border-b border-border pb-6">
                  <div className="flex justify-between">
                    <span>Subtotal ({totalItems} items)</span>
                    <span>{subtotal} GHC</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Delivery option is chosen at checkout.
                  </p>
                </div>
                
                <div className="flex justify-between items-center mb-8">
                  <span className="font-bold uppercase tracking-widest">Total</span>
                  <span className="font-serif text-2xl font-bold">
                    {subtotal} GHC
                  </span>
                </div>
                
                <Link href="/checkout">
                  <button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-4 uppercase tracking-widest text-sm font-bold transition-all hover:scale-[1.02] flex items-center justify-center gap-2">
                    Checkout <ArrowRight size={16} />
                  </button>
                </Link>

                <div className="mt-6 flex flex-col gap-2 text-xs text-center text-muted-foreground">
                  <p>Secure checkout</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
