import React, { useState } from 'react';
import { Layout } from '@/components/Layout';
import { useCart } from '@/context/CartContext';
import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { ArrowRight, Loader2, Truck, PackageCheck } from 'lucide-react';
import { Link } from 'wouter';

interface CustomerDetails {
  name: string;
  phone: string;
  whatsapp: string;
  email: string;
  location: string;
}

type DeliveryMethod = 'ongo' | 'self';
type DeliveryZone = 'accra' | 'extended' | 'outside';

const ZONE_INFO: Record<DeliveryZone, { label: string; fee: string; min: number; max: number }> = {
  accra: { label: 'Within Accra', fee: '35 GHC', min: 35, max: 35 },
  extended: {
    label: 'Kasoa, Tema, Amasaman, Adenta, Katamanso, Ashaiman, Abokobi & environs',
    fee: '45–60 GHC (depending on distance)',
    min: 45,
    max: 60,
  },
  outside: { label: 'Outside Accra (to station)', fee: '20 GHC', min: 20, max: 20 },
};

function getDeliverySummary(method: DeliveryMethod | '', zone: DeliveryZone | '') {
  if (method === 'self') {
    return { label: "Customer will arrange their own delivery", min: 0, max: 0 };
  }
  if (method === 'ongo' && zone) {
    const z = ZONE_INFO[zone];
    return { label: `On Go Delivery — ${z.label} — ${z.fee}`, min: z.min, max: z.max };
  }
  return null;
}

async function sendTelegramOrder(
  customer: CustomerDetails,
  items: ReturnType<typeof useCart>['items'],
  subtotal: number,
  deliveryMethod: DeliveryMethod,
  deliveryZone: DeliveryZone | ''
) {
  const token = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
  const chatId = import.meta.env.VITE_TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    throw new Error('Telegram not configured');
  }

  const itemLines = items
    .map(i => `• ${i.product.name} x${i.quantity} — ${i.product.price * i.quantity} GHC`)
    .join('\n');

  let deliveryLine: string;
  if (deliveryMethod === 'self') {
    deliveryLine = '🚚 *Delivery:* Customer will arrange their own delivery';
  } else {
    const z = ZONE_INFO[deliveryZone as DeliveryZone];
    deliveryLine = `🚚 *Delivery:* On Go Delivery (next-day) — ${z.label} — ${z.fee}`;
  }

  const message = [
    '🛍️ *NEW ORDER — Beauty Vault*',
    '',
    `👤 *Name:* ${customer.name}`,
    `📞 *Phone:* ${customer.phone}`,
    `💬 *WhatsApp:* ${customer.whatsapp}`,
    `📧 *Email:* ${customer.email}`,
    `📍 *Location:* ${customer.location}`,
    '',
    '🧾 *ORDER ITEMS:*',
    itemLines,
    '',
    `💰 Subtotal: ${subtotal} GHC`,
    deliveryLine,
  ].join('\n');

  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text: message,
      parse_mode: 'Markdown',
    }),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.description || 'Failed to send Telegram message');
  }
}

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const [, setLocation] = useLocation();

  const [form, setForm] = useState<CustomerDetails>({
    name: '',
    phone: '',
    whatsapp: '',
    email: '',
    location: '',
  });
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod | ''>('');
  const [deliveryZone, setDeliveryZone] = useState<DeliveryZone | ''>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const deliverySummary = getDeliverySummary(deliveryMethod, deliveryZone);

  if (items.length === 0) {
    return (
      <Layout>
        <div className="py-32 text-center">
          <h1 className="font-serif text-4xl mb-4">Your bag is empty</h1>
          <Link href="/shop">
            <button className="bg-primary text-primary-foreground px-8 py-3 uppercase tracking-widest text-sm font-bold">
              Continue Shopping
            </button>
          </Link>
        </div>
      </Layout>
    );
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!form.name || !form.phone || !form.whatsapp || !form.email || !form.location) {
      setError('Please fill in all fields.');
      return;
    }
    if (!deliveryMethod) {
      setError('Please choose a delivery option.');
      return;
    }
    if (deliveryMethod === 'ongo' && !deliveryZone) {
      setError('Please select your delivery area.');
      return;
    }
    setLoading(true);
    try {
      await sendTelegramOrder(form, items, subtotal, deliveryMethod, deliveryZone);
      clearCart();
      setLocation('/order-confirmation?name=' + encodeURIComponent(form.name) + '&whatsapp=' + encodeURIComponent(form.whatsapp));
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Something went wrong. Please try again.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-6 py-16">
        <h1 className="font-serif text-4xl md:text-5xl font-bold mb-10 text-center">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Customer Details Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-serif text-2xl font-bold mb-6">Your Details</h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">

              <div className="flex flex-col gap-1.5">
                <label className="text-xs uppercase tracking-widest font-bold text-muted-foreground">Full Name *</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g. Abena Mensah"
                  className="border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs uppercase tracking-widest font-bold text-muted-foreground">Phone Number *</label>
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="e.g. 0201234567"
                  className="border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs uppercase tracking-widest font-bold text-muted-foreground">WhatsApp Number *</label>
                <input
                  name="whatsapp"
                  value={form.whatsapp}
                  onChange={handleChange}
                  placeholder="e.g. 0201234567"
                  className="border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs uppercase tracking-widest font-bold text-muted-foreground">Email Address *</label>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="e.g. abena@email.com"
                  className="border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs uppercase tracking-widest font-bold text-muted-foreground">Location / Area *</label>
                <input
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="e.g. East Legon, Accra"
                  className="border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
                />
              </div>

              {/* Delivery Method */}
              <div className="flex flex-col gap-3 mt-2">
                <label className="text-xs uppercase tracking-widest font-bold text-muted-foreground">Delivery Option *</label>

                <button
                  type="button"
                  onClick={() => setDeliveryMethod('ongo')}
                  className={`flex items-start gap-3 border px-4 py-3 text-left transition-colors ${
                    deliveryMethod === 'ongo' ? 'border-primary bg-primary/5' : 'border-border hover:bg-muted/50'
                  }`}
                >
                  <Truck size={20} className="text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold">On Go Delivery</p>
                    <p className="text-xs text-muted-foreground font-light">Next-day delivery service</p>
                  </div>
                </button>

                {deliveryMethod === 'ongo' && (
                  <div className="flex flex-col gap-2 pl-2 border-l-2 border-primary/30 ml-2">
                    {(Object.keys(ZONE_INFO) as DeliveryZone[]).map(zoneKey => {
                      const z = ZONE_INFO[zoneKey];
                      return (
                        <button
                          key={zoneKey}
                          type="button"
                          onClick={() => setDeliveryZone(zoneKey)}
                          className={`flex justify-between items-center gap-3 border px-4 py-3 text-left text-sm transition-colors ${
                            deliveryZone === zoneKey ? 'border-primary bg-primary/5' : 'border-border hover:bg-muted/50'
                          }`}
                        >
                          <span className="font-light">{z.label}</span>
                          <span className="font-bold whitespace-nowrap ml-3">{z.fee}</span>
                        </button>
                      );
                    })}
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setDeliveryMethod('self')}
                  className={`flex items-start gap-3 border px-4 py-3 text-left transition-colors ${
                    deliveryMethod === 'self' ? 'border-primary bg-primary/5' : 'border-border hover:bg-muted/50'
                  }`}
                >
                  <PackageCheck size={20} className="text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold">I'll arrange my own delivery</p>
                    <p className="text-xs text-muted-foreground font-light">No delivery fee — you organize pickup or transport</p>
                  </div>
                </button>
              </div>

              {error && (
                <p className="text-destructive text-sm font-medium">{error}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="mt-2 bg-primary hover:bg-primary/90 text-primary-foreground py-4 uppercase tracking-widest text-sm font-bold flex items-center justify-center gap-2 transition-all hover:scale-[1.02] disabled:opacity-60 disabled:hover:scale-100 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <><Loader2 size={18} className="animate-spin" /> Placing Order…</>
                ) : (
                  <>Place Order <ArrowRight size={16} /></>
                )}
              </button>
            </form>
          </motion.div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-serif text-2xl font-bold mb-6">Order Summary</h2>
            <div className="bg-secondary/30 p-6 flex flex-col gap-4">
              {items.map(item => (
                <div key={item.product.id} className="flex gap-4 items-center">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-16 h-20 object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-primary uppercase tracking-widest font-bold">{item.product.category}</p>
                    <p className="font-medium text-sm leading-tight">{item.product.name}</p>
                    <p className="text-xs text-muted-foreground mt-1">Qty: {item.quantity}</p>
                  </div>
                  <p className="font-medium text-sm flex-shrink-0">{item.product.price * item.quantity} GHC</p>
                </div>
              ))}

              <div className="border-t border-border pt-4 mt-2 flex flex-col gap-2 text-sm">
                <div className="flex justify-between font-light">
                  <span>Subtotal</span>
                  <span>{subtotal} GHC</span>
                </div>
                <div className="flex justify-between font-light">
                  <span>Delivery</span>
                  <span className="text-right">
                    {deliverySummary ? deliverySummary.label.split(' — ').slice(1).join(' — ') || deliverySummary.label : 'Select an option'}
                  </span>
                </div>
              </div>

              <div className="border-t border-border pt-4 flex justify-between items-center">
                <span className="font-bold uppercase tracking-widest text-sm">Total</span>
                <span className="font-serif text-2xl font-bold text-right">
                  {deliverySummary
                    ? deliverySummary.min === deliverySummary.max
                      ? `${subtotal + deliverySummary.min} GHC`
                      : `${subtotal + deliverySummary.min}–${subtotal + deliverySummary.max} GHC`
                    : `${subtotal} GHC`}
                </span>
              </div>

              <p className="text-xs text-muted-foreground text-center pt-2">
                Payment is arranged via WhatsApp after your order is confirmed.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
