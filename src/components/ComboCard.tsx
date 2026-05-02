import React from "react";
import { motion } from "motion/react";
import { Combo, Product } from "../types";
import { products as allProducts } from "../data/mockData";
import { Link } from "react-router-dom";
import { Check, Plus } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function ComboCard({ combo }: { combo: Combo }) {
  const comboProducts = allProducts.filter(p => combo.productIds.includes(p.id));
  const individualTotal = comboProducts.reduce((acc, p) => acc + p.originalPrice, 0);
  const savings = individualTotal - combo.comboPrice;
  const savingsPercent = Math.round((savings / individualTotal) * 100);
  const { dispatch } = useCart();

  const handleAddCombo = () => {
    dispatch({
      type: "ADD_ITEM",
      item: {
        id: Math.random().toString(36).substr(2, 9),
        comboId: combo.id,
        quantity: 1,
        isSubscription: false,
        price: combo.comboPrice
      }
    });
  };

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="glass rounded-3xl p-6 lg:p-8 relative overflow-hidden group border border-white/40"
    >
      <div className="absolute -top-4 -right-4 w-32 h-32 bg-accent-rose/10 blur-3xl rounded-full" />
      
      <div className="flex flex-col lg:flex-row gap-8 items-center">
        {/* Visual Stack */}
        <div className="relative w-48 h-48 shrink-0">
          {comboProducts.slice(0, 3).map((p, idx) => (
            <motion.div
              key={p.id}
              initial={{ x: 0, rotate: 0 }}
              whileInView={{ x: idx * 25, rotate: idx * 5 }}
              className="absolute inset-0 rounded-2xl overflow-hidden shadow-xl border-4 border-white"
              style={{ zIndex: 10 - idx }}
            >
              <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />
            </motion.div>
          ))}
        </div>

        {/* Info */}
        <div className="flex-grow space-y-4 text-center lg:text-left">
          <div className="space-y-1">
            <h3 className="font-serif text-2xl font-bold">{combo.name}</h3>
            <p className="text-sm text-text-espresso/60">{combo.description}</p>
          </div>

          <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
            {comboProducts.map(p => (
              <span key={p.id} className="text-[10px] font-bold bg-accent-rose/5 text-accent-rose px-2 py-1 rounded-full flex items-center gap-1">
                <Check size={10} /> {p.name}
              </span>
            ))}
          </div>

          <div className="pt-2">
            <div className="flex items-baseline gap-2 justify-center lg:justify-start">
               <span className="text-3xl font-bold text-accent-rose">₹{combo.comboPrice}</span>
               <span className="text-sm text-text-espresso/40 line-through">₹{individualTotal}</span>
            </div>
            <div className="mt-2 inline-flex items-center gap-2 px-3 py-1 bg-green-50 border border-green-100 rounded-full">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[10px] font-extrabold text-green-700 uppercase tracking-widest">
                Save ₹{savings} ({savingsPercent}% OFF)
              </span>
            </div>
          </div>

          <button 
            onClick={handleAddCombo}
            className="w-full lg:w-auto px-8 py-3 bg-text-espresso text-white rounded-xl font-bold hover:bg-accent-rose transition-all flex items-center justify-center gap-2"
          >
            <Plus size={18} />
            Add Combo to Cart
          </button>
        </div>
      </div>

      {/* Shimmer Effect */}
      <div className="absolute top-0 -left-full w-1/2 h-full bg-gradient-to-r from-transparent via-white/20 to-transparent rotate-12 transition-all duration-1000 group-hover:left-full pointer-events-none" />
    </motion.div>
  );
}
