import { useState } from "react";
import { combos, products as allProducts } from "../data/mockData";
import ComboCard from "../components/ComboCard";
import { motion } from "motion/react";
import { Check, Package, Sparkles } from "lucide-react";
import { useCart } from "../context/CartContext";
import { Category } from "../types";

export default function CombosPage() {
  const [activeTab, setActiveTab] = useState<"all" | Category | "gift">("all");
  const [selectedForCustom, setSelectedForCustom] = useState<string[]>([]);
  const { dispatch } = useCart();

  const filteredCombos = combos.filter(c => activeTab === "all" || c.category === activeTab);

  const handleCreateCustom = () => {
    if (selectedForCustom.length < 2) return;
    const discount = selectedForCustom.length === 2 ? 0.1 : 0.2;
    const total = allProducts
      .filter(p => selectedForCustom.includes(p.id))
      .reduce((acc, p) => acc + p.price, 0);
    
    dispatch({
      type: "ADD_ITEM",
      item: {
        id: Math.random().toString(36).substr(2, 9),
        quantity: 1,
        isSubscription: false,
        price: Math.round(total * (1 - discount)),
        variantLabel: `Custom Combo (${selectedForCustom.length} items)`
      }
    });
    setSelectedForCustom([]);
  };

  return (
    <div className="min-h-screen pb-24">
      <section className="bg-pearl-white noise-texture py-20 px-4 sm:px-6 lg:px-8 border-b border-accent-rose/5">
        <div className="max-w-7xl mx-auto text-center space-y-6">
           <motion.div 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full text-accent-rose font-bold text-xs uppercase tracking-widest"
           >
              <Package size={14} /> Curated Value Sets
           </motion.div>
           <h1 className="text-5xl md:text-7xl font-serif font-bold text-text-espresso">
              Routine Kits <span className="text-accent-rose italic">& Combos.</span>
           </h1>
           <p className="text-xl text-text-espresso/60 max-w-2xl mx-auto font-medium">
             Hand-picked product sets for complete results. Save up to 40%.
           </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {["all", "skincare", "makeup", "haircare", "gift"].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-8 py-3 rounded-2xl font-bold text-sm transition-all border-2 ${
                activeTab === tab ? "bg-accent-rose text-white border-accent-rose shadow-lg" : "bg-white text-text-espresso/50 border-accent-rose/5 hover:border-accent-rose/20"
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
           {filteredCombos.map(combo => (
             <ComboCard key={combo.id} combo={combo} />
           ))}
        </div>

        <section className="mt-32 space-y-12">
           <div className="text-center space-y-4">
              <h2 className="text-4xl font-serif font-bold text-text-espresso">Build Your Own Bundle</h2>
              <p className="text-text-espresso/50">Choose items to unlock 10% or 20% off.</p>
           </div>

           <div className="glass rounded-[3rem] p-8 lg:p-12 border-2 border-dashed border-accent-rose/20">
              <div className="grid grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
                {allProducts.slice(0, 10).map(p => (
                  <div 
                    key={p.id}
                    onClick={() => {
                       setSelectedForCustom(prev => 
                         prev.includes(p.id) ? prev.filter(id => id !== p.id) : [...prev, p.id]
                       );
                    }}
                    className={`relative cursor-pointer rounded-2xl overflow-hidden border-4 transition-all ${
                      selectedForCustom.includes(p.id) ? "border-accent-rose shadow-xl scale-105" : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                     <img src={p.images[0]} alt={p.name} className="w-full aspect-square object-cover" />
                     <div className="p-3 bg-white/90">
                        <p className="text-xs font-bold truncate">{p.name}</p>
                        <p className="text-xs font-bold text-accent-rose">₹{p.price}</p>
                     </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col md:flex-row items-center justify-between gap-8 bg-white p-8 rounded-[2rem] border border-accent-rose/10">
                 <div className="space-y-1">
                    <p className="text-xs font-bold opacity-40 uppercase">Your Selection</p>
                    <p className="text-2xl font-serif font-bold">{selectedForCustom.length} Items Selected</p>
                    {selectedForCustom.length >= 2 && (
                       <p className="text-sm text-green-600 font-bold flex items-center gap-1"><Sparkles size={14}/> Bundle Discount Applied!</p>
                    )}
                 </div>
                 <button 
                   disabled={selectedForCustom.length < 2}
                   onClick={handleCreateCustom}
                   className="px-12 py-5 bg-text-espresso text-white rounded-2xl font-bold hover:bg-accent-rose disabled:opacity-30"
                 >
                    Add Custom Combo
                 </button>
              </div>
           </div>
        </section>
      </div>
    </div>
  );
}
