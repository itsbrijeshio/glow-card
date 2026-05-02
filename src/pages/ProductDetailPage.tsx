import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { products, combos } from "../data/mockData";
import { Star, Truck, ShieldCheck, RefreshCw, Minus, Plus, ChevronDown, ChevronUp, Package, Heart, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useCart } from "../context/CartContext";
import { cn } from "../lib/utils";
import ProductCard from "../components/ProductCard";

export default function ProductDetailPage() {
  const { id } = useParams();
  const product = products.find(p => p.id === id);
  const { dispatch } = useCart();

  const [quantity, setQuantity] = useState(1);
  const [purchaseType, setPurchaseType] = useState<"one-time" | "subscription">("one-time");
  const [subFreq, setSubFreq] = useState(30);
  const [activeTab, setActiveTab] = useState<string | null>("ingredients");

  // Related products
  const related = products.filter(p => p.category === product?.category && p.id !== id).slice(0, 4);

  if (!product) return <div className="py-24 text-center">Product not found.</div>;

  const handleAddToCart = () => {
    dispatch({
      type: "ADD_ITEM",
      item: {
        id: Math.random().toString(36).substr(2, 9),
        productId: product.id,
        quantity,
        isSubscription: purchaseType === "subscription",
        subscriptionFrequency: purchaseType === "subscription" ? subFreq : undefined,
        price: purchaseType === "subscription" ? Math.round(product.price * (1 - product.subscriptionDiscount / 100)) : product.price,
      }
    });

    // Pulse effect could be added here if we had a state for it
  };

  return (
    <div className="min-h-screen pb-24">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-text-espresso/40">
        <Link to="/" className="hover:text-accent-rose">Home</Link>
        <span>/</span>
        <Link to="/products" className="hover:text-accent-rose">Products</Link>
        <span>/</span>
        <span className="text-text-espresso">{product.name}</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left: Images */}
          <div className="space-y-6">
            <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               animate={{ opacity: 1, scale: 1 }}
               className="aspect-[4/5] bg-pearl-white rounded-[2rem] overflow-hidden shadow-lg border border-accent-rose/5"
            >
              <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
            </motion.div>
            <div className="grid grid-cols-4 gap-4">
              {product.images.concat(product.images).slice(0, 4).map((img, i) => (
                <div key={i} className="aspect-square rounded-2xl overflow-hidden border border-accent-rose/10 bg-pearl-white cursor-pointer hover:border-accent-rose transition-colors shadow-sm">
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            
            {/* Trust Badges Desktop */}
            <div className="hidden lg:grid grid-cols-2 gap-4 mt-12">
               {[
                 { icon: ShieldCheck, title: "Authentic Product", desc: "100% Brand Certified" },
                 { icon: Truck, title: "Free Delivery", desc: "On orders above ₹499" },
                 { icon: Package, title: "Easy Returns", desc: "15-day return policy" },
                 { icon: CheckCircle2, title: "Derm Tested", desc: "Safe for sensitive skin" }
               ].map((item, i) => (
                 <div key={i} className="flex items-center gap-3 p-4 bg-pearl-white rounded-2xl border border-accent-rose/5">
                    <item.icon size={20} className="text-accent-rose" />
                    <div>
                      <p className="text-xs font-bold">{item.title}</p>
                      <p className="text-[10px] text-text-espresso/40 font-semibold">{item.desc}</p>
                    </div>
                 </div>
               ))}
            </div>
          </div>

          {/* Right: Info */}
          <div className="space-y-8">
            <div className="space-y-4">
               <div className="flex justify-between items-center">
                  <span className="text-xs font-extrabold text-accent-rose uppercase tracking-[0.2em]">{product.brand}</span>
                  <button className="p-2 glass rounded-full hover:bg-red-50 hover:text-red-500 transition-all">
                     <Heart size={20} />
                  </button>
               </div>
               <h1 className="text-4xl lg:text-5xl font-serif font-bold leading-tight">{product.name}</h1>
               <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1 bg-accent-rose text-white px-2 py-0.5 rounded-lg text-sm font-bold">
                     <Star size={14} className="fill-white" />
                     {product.rating}
                  </div>
                  <span className="text-sm font-bold text-text-espresso/50 underline decoration-accent-rose/20 cursor-pointer">{product.reviewCount} Reviews</span>
                  {product.isBestseller && <span className="text-[10px] uppercase font-bold bg-green-50 text-green-700 px-2 py-1 rounded-full">Bestseller</span>}
               </div>
               
               <div className="pt-2 flex items-baseline gap-4">
                  <span className="text-4xl font-bold text-text-espresso">₹{product.price}</span>
                  <span className="text-xl text-text-espresso/30 line-through font-medium">₹{product.originalPrice}</span>
                  <span className="px-3 py-1 bg-accent-rose/10 text-accent-rose text-sm font-bold rounded-full">
                     {product.discount}% OFF
                  </span>
               </div>
            </div>

            <p className="text-lg text-text-espresso/70 leading-relaxed italic font-medium">
               "Achieve effortless glow with our most requested {product.category} formula. Designed for {product.skinType.join(" & ")} skin types."
            </p>

            <div className="space-y-6">
              {/* Variant Selector Mock */}
              <div className="space-y-3">
                 <p className="text-xs font-bold uppercase tracking-widest opacity-40">Choose Volume</p>
                 <div className="flex gap-3">
                   {["30ml", "50ml", "100ml"].map(vol => (
                     <button key={vol} className={cn(
                       "px-6 py-2 rounded-xl text-sm font-bold transition-all border-2",
                       vol === "50ml" ? "border-accent-rose bg-accent-rose/5 text-accent-rose" : "border-accent-rose/10 hover:border-accent-rose/30"
                     )}>
                        {vol}
                     </button>
                   ))}
                 </div>
              </div>

              {/* Purchase Toggles */}
              <div className="space-y-4">
                 <p className="text-xs font-bold uppercase tracking-widest opacity-40">Frequency</p>
                 <div className="space-y-3">
                    <button 
                      onClick={() => setPurchaseType("one-time")}
                      className={cn(
                        "w-full flex items-center justify-between p-4 rounded-2xl border-2 transition-all group",
                        purchaseType === "one-time" ? "border-accent-rose bg-pearl-white" : "border-accent-rose/10 opacity-70"
                      )}
                    >
                       <div className="flex items-center gap-3">
                          <div className={cn("w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all", purchaseType === "one-time" ? "border-accent-rose bg-accent-rose" : "border-accent-rose/20 bg-white")}>
                             {purchaseType === "one-time" && <div className="w-2 h-2 rounded-full bg-white" />}
                          </div>
                          <div className="text-left">
                             <p className="font-bold">One-Time Purchase</p>
                             {purchaseType === "one-time" && <p className="text-[10px] text-text-espresso/50">Standard one-off checkout</p>}
                          </div>
                       </div>
                       <span className="font-bold">₹{product.price}</span>
                    </button>

                    <button 
                      onClick={() => setPurchaseType("subscription")}
                      className={cn(
                        "w-full flex flex-col p-4 rounded-2xl border-2 transition-all",
                        purchaseType === "subscription" ? "border-accent-rose bg-pearl-white" : "border-accent-rose/10 opacity-70"
                      )}
                    >
                       <div className="flex items-center justify-between w-full mb-3">
                          <div className="flex items-center gap-3">
                             <div className={cn("w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all", purchaseType === "subscription" ? "border-accent-rose bg-accent-rose" : "border-accent-rose/20 bg-white")}>
                                {purchaseType === "subscription" && <div className="w-2 h-2 rounded-full bg-white" />}
                             </div>
                             <div className="text-left">
                                <p className="font-bold">Subscribe & Save {product.subscriptionDiscount}%</p>
                                <p className="text-[10px] text-accent-rose font-bold uppercase">Featured savings</p>
                             </div>
                          </div>
                          <span className="font-bold">₹{Math.round(product.price * (1 - product.subscriptionDiscount / 100))}</span>
                       </div>
                       
                       {purchaseType === "subscription" && (
                         <div className="grid grid-cols-3 gap-2 pt-2 border-t border-accent-rose/10">
                            {[30, 45, 60].map(days => (
                              <button 
                                key={days}
                                onClick={(e) => { e.stopPropagation(); setSubFreq(days); }}
                                className={cn(
                                  "py-2 rounded-lg text-xs font-bold transition-all",
                                  subFreq === days ? "bg-accent-rose text-white" : "bg-accent-rose/5 text-accent-rose"
                                )}
                              >
                                {days} Days
                              </button>
                            ))}
                         </div>
                       )}
                    </button>
                 </div>
              </div>

              {/* Quantity and Cart */}
              <div className="flex flex-col sm:flex-row gap-4">
                 <div className="flex items-center justify-between px-4 py-4 bg-pearl-white rounded-2xl border-2 border-accent-rose/10 min-w-[140px]">
                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-1 hover:text-accent-rose"><Minus size={18} /></button>
                    <span className="font-bold text-lg">{quantity}</span>
                    <button onClick={() => setQuantity(quantity + 1)} className="p-1 hover:text-accent-rose"><Plus size={18} /></button>
                 </div>
                 <button 
                   onClick={handleAddToCart}
                   className="flex-grow py-4 bg-text-espresso text-white rounded-2xl font-bold text-lg shadow-xl hover:bg-accent-rose shadow-accent-rose/5 transition-all uppercase tracking-widest"
                 >
                    {purchaseType === "subscription" ? "Subscribe Now" : "Add to Cart"}
                 </button>
              </div>

              <p className="text-center text-xs font-bold text-text-espresso/40">
                 {product.reorderCount.toLocaleString()} people have reordered this in last 30 days
              </p>
            </div>

            {/* Accordion */}
            <div className="space-y-2 border-t border-accent-rose/10 pt-8">
               {[
                 { id: "ingredients", title: "Key Ingredients", content: product.keyIngredients.join(", ") },
                 { id: "use", title: "How to Use", content: product.howToUse.map((s, i) => `${i+1}. ${s}`).join("\n") },
                 { id: "shipping", title: "Shipping & Returns", content: "Free shipping above ₹499. 15-day easy returns." }
               ].map((item) => (
                 <div key={item.id} className="group">
                    <button 
                      onClick={() => setActiveTab(activeTab === item.id ? null : item.id)}
                      className="w-full flex justify-between items-center py-4 font-serif text-xl font-bold text-left group-hover:text-accent-rose transition-colors"
                    >
                       {item.title}
                       {activeTab === item.id ? <Minus size={20} /> : <Plus size={20} />}
                    </button>
                    <AnimatePresence>
                       {activeTab === item.id && (
                         <motion.div
                           initial={{ height: 0, opacity: 0 }}
                           animate={{ height: "auto", opacity: 1 }}
                           exit={{ height: 0, opacity: 0 }}
                           className="overflow-hidden"
                         >
                            <p className="pb-4 text-text-espresso/60 font-medium whitespace-pre-line">{item.content}</p>
                         </motion.div>
                       )}
                    </AnimatePresence>
                 </div>
               ))}
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-32 space-y-12">
           <h2 className="text-4xl font-serif font-bold text-center">Complete Your Ritual</h2>
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
           </div>
        </div>
      </div>

      {/* Mobile Sticky CTA */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 bg-white/80 backdrop-blur-xl border-t border-accent-rose/10 p-4 z-40">
         <div className="flex gap-4">
            <div className="flex-grow space-y-1">
               <p className="text-xs font-bold opacity-40 uppercase truncate">{product.name}</p>
               <p className="text-lg font-bold text-accent-rose">₹{product.price}</p>
            </div>
            <button 
              onClick={handleAddToCart}
              className="px-8 bg-text-espresso text-white rounded-xl font-bold uppercase text-xs"
            >
              Add
            </button>
         </div>
      </div>
    </div>
  );
}
