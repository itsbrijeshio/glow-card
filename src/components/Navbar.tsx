import { ShoppingCart, Search, User, Menu, Heart } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function Navbar() {
  const { state } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const cartCount = state.items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="sticky top-0 z-50 bg-base-warm/80 backdrop-blur-lg border-b border-accent-rose/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex flex-col">
            <span className="font-serif text-3xl font-bold text-text-espresso leading-none">GlowCart</span>
            <span className="text-[10px] tracking-[0.2em] font-medium text-accent-rose uppercase">Your Glow. Your Ritual.</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/products" className="text-text-espresso/80 hover:text-accent-rose font-medium transition-colors">Products</Link>
            <Link to="/combos" className="text-text-espresso/80 hover:text-accent-rose font-medium transition-colors">Combos</Link>
            <Link to="/admin" className="text-text-espresso/80 hover:text-accent-rose font-medium transition-colors">Admin</Link>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-5">
            <button className="p-2 text-text-espresso/70 hover:text-accent-rose transition-colors">
              <Search size={22} />
            </button>
            <Link to="/cart" className="p-2 text-text-espresso/70 hover:text-accent-rose transition-colors relative">
              <ShoppingCart size={22} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-accent-rose text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-base-warm border-b border-accent-rose/10"
          >
            <div className="px-4 py-6 space-y-4">
              <Link to="/products" className="block text-lg font-medium" onClick={() => setIsMenuOpen(false)}>Shop All Products</Link>
              <Link to="/combos" className="block text-lg font-medium" onClick={() => setIsMenuOpen(false)}>Combo Sets</Link>
              <Link to="/admin" className="block text-lg font-medium" onClick={() => setIsMenuOpen(false)}>Admin Panel</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
