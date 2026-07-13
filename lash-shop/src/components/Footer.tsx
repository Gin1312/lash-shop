import { Link } from 'wouter';
import { SiTiktok, SiWhatsapp } from 'react-icons/si';
import logoImage from '@assets/0_57c0cd2e-ed0d-41f3-85f8-624f0f15560b_1783698821589.jpeg';

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16 px-6 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <img src={logoImage} alt="Beauty Vault" className="h-16 w-auto object-contain mb-5 brightness-0 invert" />
          <p className="text-background/70 max-w-sm mb-6 font-light leading-relaxed">
            Quality yet affordable cluster lashes. We bring you soft, premium DIY cluster lash kits, accessories, and everything you need for a flawless lash map at home.
          </p>
          <div className="flex gap-4">
            <a
              href="https://www.tiktok.com/@beauty.vault49"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              data-testid="link-tiktok"
              className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center cursor-pointer hover:bg-primary transition-colors"
            >
              <SiTiktok size={16} />
            </a>
            <a
              href="https://wa.me/0208670098"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              data-testid="link-whatsapp"
              className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center cursor-pointer hover:bg-primary transition-colors"
            >
              <SiWhatsapp size={16} />
            </a>
          </div>
        </div>

        <div>
          <h3 className="uppercase tracking-widest font-semibold text-sm mb-6">Shop</h3>
          <ul className="flex flex-col gap-4 text-background/70 font-light">
            <li><Link href="/shop"><span className="cursor-pointer hover:text-white transition-colors">All Products</span></Link></li>
            <li><Link href="/shop?category=Cluster+Lash+Sets"><span className="cursor-pointer hover:text-white transition-colors">Cluster Lash Sets</span></Link></li>
            <li><Link href="/shop?category=DIY+Kits"><span className="cursor-pointer hover:text-white transition-colors">DIY Kits</span></Link></li>
            <li><Link href="/shop?category=Accessories"><span className="cursor-pointer hover:text-white transition-colors">Accessories</span></Link></li>
          </ul>
        </div>

        <div>
          <h3 className="uppercase tracking-widest font-semibold text-sm mb-6">Contact</h3>
          <ul className="flex flex-col gap-4 text-background/70 font-light text-sm">
            <li className="flex items-center gap-2">
              <SiWhatsapp size={14} className="shrink-0" />
              <a href="https://wa.me/0208670098" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                0208670098
              </a>
            </li>
            <li className="flex items-center gap-2">
              <SiTiktok size={14} className="shrink-0" />
              <a href="https://www.tiktok.com/@beauty.vault49" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                @beauty.vault49
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-background/20 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-background/50 font-light">
        <p>&copy; {new Date().getFullYear()} Beauty Vault. All rights reserved.</p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
        </div>
      </div>
    </footer>
  );
}
