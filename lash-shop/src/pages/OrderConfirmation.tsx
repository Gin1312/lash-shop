import { Layout } from '@/components/Layout';
import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { SiWhatsapp } from 'react-icons/si';

export default function OrderConfirmation() {
  const params = new URLSearchParams(window.location.search);
  const name = params.get('name') || 'there';
  const whatsapp = params.get('whatsapp') || '';

  return (
    <Layout>
      <div className="min-h-[80vh] flex items-center justify-center px-6 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-lg w-full text-center"
        >
          {/* Checkmark */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 15 }}
            className="flex justify-center mb-8"
          >
            <CheckCircle2 size={80} className="text-primary" strokeWidth={1.5} />
          </motion.div>

          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            Order Received! 🎉
          </h1>

          <p className="text-lg font-light text-muted-foreground mb-6 leading-relaxed">
            Thank you, <span className="font-semibold text-foreground">{name}</span>!
            Your order has been received successfully.
          </p>

          <div className="bg-secondary/40 border border-primary/20 rounded-sm px-6 py-5 mb-8 text-left">
            <div className="flex items-start gap-3">
              <SiWhatsapp size={22} className="text-primary flex-shrink-0 mt-0.5" />
              <p className="text-sm font-light leading-relaxed">
                Expect a WhatsApp message from <span className="font-semibold">Beauty Vault</span> shortly
                {whatsapp && (
                  <> on <span className="font-semibold">{whatsapp}</span></>
                )}{' '}
                so we can confirm your order and arrange payment. 💕
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/shop">
              <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 uppercase tracking-widest text-sm font-bold transition-all hover:scale-[1.02]">
                Continue Shopping
              </button>
            </Link>
            <Link href="/">
              <button className="border border-border px-8 py-4 uppercase tracking-widest text-sm font-bold hover:bg-muted transition-all">
                Back to Home
              </button>
            </Link>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}
