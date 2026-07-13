import { Layout } from '@/components/Layout';
import { ProductCard } from '@/components/ProductCard';
import { PRODUCTS, IMAGES } from '@/data/products';
import { Link } from 'wouter';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ShieldCheck, Heart, Sparkles } from 'lucide-react';

export default function Home() {
  const bestsellers = PRODUCTS.filter(p => p.bestseller).slice(0, 4);

  return (
    <Layout>
      {/* Hero Section — Logo centrepiece */}
      <section className="relative min-h-[85vh] w-full flex flex-col items-center justify-center bg-background overflow-hidden pt-24 pb-16">
        {/* Decorative blush rings */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[600px] h-[600px] rounded-full border border-primary/10 absolute" />
          <div className="w-[800px] h-[800px] rounded-full border border-primary/5 absolute" />
          <div className="w-[400px] h-[400px] rounded-full bg-secondary/40 absolute blur-3xl" />
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex flex-col items-center text-center gap-8"
        >
          {/* Logo — large and proud */}
          <img
            src={IMAGES.logo}
            alt="Beauty Vault"
            className="w-56 h-56 md:w-72 md:h-72 object-contain drop-shadow-xl rounded-full"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-col items-center gap-4"
          >
            <span className="uppercase tracking-[0.25em] text-sm font-medium text-primary">
              Quality Yet Affordable
            </span>
            <h1 className="font-serif text-4xl md:text-6xl font-bold leading-tight max-w-2xl">
              Your perfect lash map starts here.
            </h1>
            <p className="text-base md:text-lg font-light text-muted-foreground max-w-md">
              Premium cluster lashes, DIY kits, and accessories — soft, beautiful, and affordable.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <Link href="/shop">
                <button
                  data-testid="button-shop-collection"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 uppercase tracking-widest text-sm font-bold transition-all hover:scale-[1.02] flex items-center justify-center gap-2"
                >
                  Shop The Collection <ArrowRight size={16} />
                </button>
              </Link>
              <Link href="/shop?category=DIY+Kits">
                <button
                  data-testid="button-shop-kits"
                  className="bg-transparent border border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-4 uppercase tracking-widest text-sm font-bold transition-all flex items-center justify-center"
                >
                  DIY Kits
                </button>
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Featured Categories */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Cluster Lash Sets",
                desc: "Trays for every style",
                img: PRODUCTS.find(p => p.id === 'mega-volume-book-set')?.image,
                link: "/shop?category=Cluster+Lash+Sets",
              },
              {
                title: "DIY Kits",
                desc: "Everything in one box",
                img: PRODUCTS.find(p => p.id === 'all-in-one-diy-kit')?.image,
                link: "/shop?category=DIY+Kits",
              },
              {
                title: "Accessories",
                desc: "Glue, wands & more",
                img: PRODUCTS.find(p => p.id === 'waterproof-lash-glue')?.image,
                link: "/shop?category=Accessories",
              },
            ].map((cat, i) => (
              <Link key={i} href={cat.link}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="group relative h-96 cursor-pointer overflow-hidden bg-muted"
                  data-testid={`card-category-${i}`}
                >
                  <img
                    src={cat.img}
                    alt={cat.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors duration-300" />
                  <div className="absolute inset-0 p-8 flex flex-col justify-end">
                    <h3 className="text-background font-serif text-3xl font-bold mb-2">{cat.title}</h3>
                    <p className="text-background/80 font-light flex items-center gap-2 group-hover:text-secondary transition-colors">
                      {cat.desc} <ArrowRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    </p>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Bestsellers Grid */}
      <section className="py-24 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="uppercase tracking-widest text-primary text-sm font-bold mb-2 block">Customer Favourites</span>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">The Bestsellers</h2>
            </div>
            <Link href="/shop">
              <span className="hidden md:flex uppercase tracking-widest text-sm font-bold hover:text-primary transition-colors cursor-pointer items-center gap-2">
                View All <ArrowRight size={14} />
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {bestsellers.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>

          <div className="mt-10 md:hidden flex justify-center">
            <Link href="/shop">
              <button className="border border-foreground px-8 py-3 uppercase tracking-widest text-sm font-bold">
                View All
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Banner Section */}
      <section className="py-24 relative overflow-hidden flex items-center justify-center min-h-[60vh]">
        <div className="absolute inset-0 z-0">
          <img src={IMAGES.bestsellerBanner} alt="Beauty Vault lashes" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-foreground/70" />
        </div>
        <div className="relative z-10 text-center text-background px-6 max-w-3xl">
          <h2 className="font-serif text-4xl md:text-6xl font-bold mb-6">DIY Lashes Made Easy</h2>
          <p className="text-lg md:text-xl font-light opacity-90 mb-10">
            Our kits come with everything you need — clusters, bond & seal, tweezers, and remover. A full salon look from your own mirror.
          </p>
          <Link href="/shop?category=DIY+Kits">
            <button className="bg-background text-foreground hover:bg-secondary px-8 py-4 uppercase tracking-widest text-sm font-bold transition-all">
              Shop DIY Kits
            </button>
          </Link>
        </div>
      </section>

      {/* Value Props */}
      <section className="py-20 bg-background border-t border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            {[
              {
                icon: <ShieldCheck size={32} className="text-primary mb-4 mx-auto" />,
                title: "Premium Quality",
                desc: "Soft, lightweight cluster lashes made with premium fibres for a comfortable, natural finish.",
              },
              {
                icon: <Sparkles size={32} className="text-primary mb-4 mx-auto" />,
                title: "Affordable Prices",
                desc: "Luxury-look lashes at prices that make sense. Starting from just 25 GHC.",
              },
              {
                icon: <Heart size={32} className="text-primary mb-4 mx-auto" />,
                title: "DIY Friendly",
                desc: "Our kits are designed for easy at-home application — no salon visit required.",
              },
            ].map((prop, i) => (
              <div key={i} className="flex flex-col items-center">
                {prop.icon}
                <h3 className="font-serif text-2xl font-bold mb-3">{prop.title}</h3>
                <p className="text-muted-foreground font-light">{prop.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-serif text-4xl font-bold mb-4">Stay in the Loop.</h2>
          <p className="mb-8 opacity-90 font-light">
            Be the first to know about new arrivals, exclusive deals, and lash tips from Beauty Vault.
          </p>
          <form
            className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="Your email address"
              data-testid="input-newsletter-email"
              className="flex-1 bg-transparent border border-primary-foreground/30 px-4 py-3 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:border-primary-foreground"
            />
            <button
              data-testid="button-newsletter-subscribe"
              className="bg-primary-foreground text-primary px-8 py-3 uppercase tracking-widest text-sm font-bold hover:bg-secondary transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </Layout>
  );
}
