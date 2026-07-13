import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import logoImage from '@assets/0_57c0cd2e-ed0d-41f3-85f8-624f0f15560b_1783698821589.jpeg';

export function Navbar() {
  const [location] = useLocation();
  const { totalItems } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMobileMenuOpen(false);

  const links = [
    { href: '/', label: 'Home' },
    { href: '/shop', label: 'Shop All' },
    { href: '/about', label: 'About Us' },
  ];

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-background/95 backdrop-blur-md border-b border-border shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="w-full bg-primary text-primary-foreground text-center text-xs py-2 tracking-widest font-medium">
        NEXT-DAY DELIVERY IN ACCRA WITH ON GO DELIVERY
      </div>

      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <button
          className="md:hidden p-2 -ml-2 text-foreground"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Open menu"
          data-testid="button-mobile-menu"
        >
          <Menu size={24} />
        </button>

        <nav className="hidden md:flex items-center gap-8 text-sm tracking-wide">
          {links.map(link => (
            <Link key={link.href} href={link.href}>
              <span
                data-testid={`link-nav-${link.label.toLowerCase().replace(' ', '-')}`}
                className={`uppercase font-medium cursor-pointer transition-colors hover:text-primary ${
                  location === link.href ? 'text-primary' : 'text-foreground/80'
                }`}
              >
                {link.label}
              </span>
            </Link>
          ))}
        </nav>

        <Link href="/">
          <span className="cursor-pointer absolute left-1/2 -translate-x-1/2" data-testid="link-logo">
            <img
              src={logoImage}
              alt="Beauty Vault"
              className="h-14 w-auto object-contain"
            />
          </span>
        </Link>

        <div className="flex items-center justify-end">
          <Link href="/cart">
            <div
              className="relative p-2 -mr-2 cursor-pointer group flex items-center gap-2"
              data-testid="link-cart"
            >
              <ShoppingBag size={22} className="text-foreground group-hover:text-primary transition-colors" />
              {totalItems > 0 && (
                <span className="absolute top-1 right-0 bg-primary text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </div>
          </Link>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
              className="fixed inset-0 bg-black/40 z-40 md:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-[80%] max-w-sm bg-background z-50 p-6 flex flex-col md:hidden border-r border-border"
            >
              <div className="flex justify-between items-center mb-10">
                <img src={logoImage} alt="Beauty Vault" className="h-12 w-auto object-contain" />
                <button onClick={closeMenu} className="p-2 -mr-2 text-foreground/70 hover:text-foreground" data-testid="button-close-menu">
                  <X size={24} />
                </button>
              </div>
              <nav className="flex flex-col gap-6">
                {links.map(link => (
                  <Link key={link.href} href={link.href}>
                    <span
                      onClick={closeMenu}
                      className={`text-lg uppercase tracking-wider font-medium cursor-pointer ${
                        location === link.href ? 'text-primary' : 'text-foreground/80'
                      }`}
                    >
                      {link.label}
                    </span>
                  </Link>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
