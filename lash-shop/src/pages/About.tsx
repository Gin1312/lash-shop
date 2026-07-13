import { Layout } from '@/components/Layout';
import { motion } from 'framer-motion';
import { SiTiktok, SiWhatsapp } from 'react-icons/si';
import aboutPhoto from '@assets/0_5bac589a-de1d-41c9-b454-3b5ad9dea88e_1783772863310.jpeg';

export default function About() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 bg-secondary/30">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-7xl font-bold mb-6"
          >
            About Beauty Vault
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl font-light text-muted-foreground leading-relaxed"
          >
            Quality. Affordability. Confidence. We believe every woman deserves
            stunning lashes without breaking the bank.
          </motion.p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="aspect-[3/4] bg-muted relative overflow-hidden"
            >
              <img
                src={aboutPhoto}
                alt="Beauty Vault"
                className="w-full h-full object-cover"
              />
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-secondary -z-10" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="uppercase tracking-widest text-primary text-sm font-bold mb-4">Our Story</h2>
              <h3 className="font-serif text-4xl md:text-5xl font-bold mb-8">
                Premium Lashes, Real Prices.
              </h3>

              <div className="space-y-6 text-muted-foreground font-light leading-relaxed">
                <p>
                  Beauty Vault was built on one simple belief: you should never have to
                  choose between quality and affordability. We are a dedicated cluster
                  lash brand offering soft, premium DIY lash products for every woman
                  who loves to look and feel her best.
                </p>
                <p>
                  Our collection is carefully curated to give you a full salon-finish
                  at home. From ultra-fluffy volume clusters to wispy, natural styles,
                  every product in our range is designed to make your lash application
                  effortless, enjoyable, and stunning.
                </p>
                <p>
                  We stock everything you need: cluster lash trays, complete DIY kits
                  with bond & seal wands, waterproof glues, tweezers, removers, and
                  more — all at prices that make sense.
                </p>
              </div>

              <div className="mt-12 pl-6 border-l-2 border-primary">
                <p className="font-serif text-2xl italic mb-4">
                  "We are a quality yet affordable cluster lash brand — because every woman deserves to feel beautiful."
                </p>
                <p className="uppercase tracking-widest text-xs font-bold">— Beauty Vault</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-24 bg-foreground text-background text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-10">What We Offer</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div>
              <h3 className="uppercase tracking-widest text-primary text-sm font-bold mb-3">Cluster Lash Sets</h3>
              <p className="font-light opacity-80 text-sm">
                A wide range of lash trays — from soft wispy naturals to mega volume books — for every style and occasion.
              </p>
            </div>
            <div>
              <h3 className="uppercase tracking-widest text-primary text-sm font-bold mb-3">Complete DIY Kits</h3>
              <p className="font-light opacity-80 text-sm">
                All-in-one kits with clusters, bond & seal wands, tweezers, and removers. Everything you need in one box.
              </p>
            </div>
            <div>
              <h3 className="uppercase tracking-widest text-primary text-sm font-bold mb-3">Lash Accessories</h3>
              <p className="font-light opacity-80 text-sm">
                Waterproof glue, dual-ended bond & seal wands, glue rings, and more to perfect your lash application.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-secondary/30">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">Get in Touch</h2>
          <p className="text-muted-foreground font-light mb-10">
            Have a question about a product or need help choosing the right lash kit?
            Reach us directly on WhatsApp or TikTok.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/0208670098"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="button-whatsapp-cta"
              className="flex items-center justify-center gap-3 bg-primary text-primary-foreground px-8 py-4 uppercase tracking-widest text-sm font-bold hover:bg-primary/90 transition-all"
            >
              <SiWhatsapp size={18} />
              WhatsApp Us
            </a>
            <a
              href="https://www.tiktok.com/@beauty.vault49"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="button-tiktok-cta"
              className="flex items-center justify-center gap-3 border border-foreground px-8 py-4 uppercase tracking-widest text-sm font-bold hover:bg-foreground hover:text-background transition-all"
            >
              <SiTiktok size={18} />
              Follow on TikTok
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
