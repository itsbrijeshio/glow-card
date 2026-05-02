import React from "react";
import { Star, RefreshCw, ShoppingBag, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { Product } from "../types";
import { useCart } from "../context/CartContext";
import { motion } from "motion/react";
import { cn } from "../lib/utils";

export default function ProductCard({ product }: { product: Product }) {
  const { dispatch } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    dispatch({
      type: "ADD_ITEM",
      item: {
        id: Math.random().toString(36).substr(2, 9),
        productId: product.id,
        quantity: 1,
        isSubscription: false,
        price: product.price,
      },
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-accent-rose/5 transition-all duration-500 border border-accent-rose/5"
    >
      {/* Badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
        {product.isBestseller && (
          <span className="px-3 py-1 bg-accent-rose text-white text-[10px] font-bold rounded-full shadow-lg uppercase tracking-wider">
            Bestseller
          </span>
        )}
        {product.discount > 0 && (
          <span className="px-3 py-1 bg-white text-accent-rose text-[10px] font-bold rounded-full shadow-lg border border-accent-rose/10">
            {product.discount}% OFF
          </span>
        )}
      </div>

      {/* Image Container */}
      <Link to={`/products/${product.id}`} className="block aspect-[4/5] overflow-hidden bg-pearl-white">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Quick Add Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
           <button 
             onClick={handleAddToCart}
             className="w-full bg-text-espresso text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-accent-rose transition-colors"
           >
              <Plus size={18} />
              Add to Cart
           </button>
        </div>
      </Link>

      {/* Content */}
      <div className="p-5 space-y-2">
        <div className="flex justify-between items-start">
          <span className="text-[10px] font-bold text-accent-rose uppercase tracking-widest">{product.brand}</span>
          <div className="flex items-center gap-1 text-xs font-bold text-text-espresso">
            <Star size={12} className="fill-accent-rose text-accent-rose" />
            {product.rating}
          </div>
        </div>

        <Link to={`/products/${product.id}`} className="block">
          <h3 className="font-serif text-lg font-bold group-hover:text-accent-rose transition-colors line-clamp-1">{product.name}</h3>
        </Link>
        
        <p className="text-xs text-text-espresso/50 line-clamp-1">{product.category.charAt(0).toUpperCase() + product.category.slice(1)} · For {product.skinType.join(", ")}</p>

        {product.reorderCount > 2000 && (
          <div className="flex items-center gap-2 text-[10px] font-semibold text-green-600 bg-green-50 w-fit px-2 py-0.5 rounded-full">
            <RefreshCw size={10} />
            {product.reorderCount.toLocaleString()}+ reorders this month
          </div>
        )}

        <div className="pt-2 flex items-baseline gap-2">
          <span className="text-xl font-bold text-text-espresso">₹{product.price}</span>
          {product.originalPrice > product.price && (
            <span className="text-xs text-text-espresso/40 line-through">₹{product.originalPrice}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
