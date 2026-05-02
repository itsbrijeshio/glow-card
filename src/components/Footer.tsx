import { Instagram, Youtube, Pin as Pinterest, MapPin, Phone, Mail } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-pearl-white border-t border-accent-rose/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex flex-col">
              <span className="font-serif text-3xl font-bold text-text-espresso">GlowCart</span>
              <span className="text-xs tracking-widest text-accent-rose uppercase">Your Glow. Your Ritual.</span>
            </Link>
            <p className="text-text-espresso/70 leading-relaxed">
              Premium cosmetics curated for your unique skin needs. We believe beauty is a ritual that starts with self-care.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-accent-rose/5 rounded-full text-accent-rose hover:bg-accent-rose hover:text-white transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="p-2 bg-accent-rose/5 rounded-full text-accent-rose hover:bg-accent-rose hover:text-white transition-all">
                <Youtube size={20} />
              </a>
              <a href="#" className="p-2 bg-accent-rose/5 rounded-full text-accent-rose hover:bg-accent-rose hover:text-white transition-all">
                <Pinterest size={20} />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-serif text-xl font-bold mb-6">Shop</h4>
            <ul className="space-y-4">
              <li><Link to="/products?category=skincare" className="hover:text-accent-rose transition-colors">Skincare</Link></li>
              <li><Link to="/products?category=makeup" className="hover:text-accent-rose transition-colors">Makeup</Link></li>
              <li><Link to="/products?category=haircare" className="hover:text-accent-rose transition-colors">Haircare</Link></li>
              <li><Link to="/combos" className="hover:text-accent-rose transition-colors">Combo Packs</Link></li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="font-serif text-xl font-bold mb-6">Help & Info</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-accent-rose transition-colors">Track Order</a></li>
              <li><a href="#" className="hover:text-accent-rose transition-colors">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-accent-rose transition-colors">Returns & Refunds</a></li>
              <li><a href="#" className="hover:text-accent-rose transition-colors">Beauty FAQ</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-xl font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin size={20} className="text-accent-rose shrink-0" />
                <span className="text-sm">Beauty Plaza, MG Road, Bangalore, India</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={20} className="text-accent-rose shrink-0" />
                <span className="text-sm">+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={20} className="text-accent-rose shrink-0" />
                <span className="text-sm">hello@glowcart.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-accent-rose/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-text-espresso/50">© 2026 GlowCart Beauty Private Limited. All rights reserved.</p>
          <div className="flex items-center space-x-4 opacity-50">
             <span className="text-[10px] font-bold uppercase tracking-widest">Visa</span>
             <span className="text-[10px] font-bold uppercase tracking-widest">Mastercard</span>
             <span className="text-[10px] font-bold uppercase tracking-widest">UPI</span>
             <span className="text-[10px] font-bold uppercase tracking-widest">Paypal</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
