import { useCart } from "../context/CartContext";
import { products as allProducts, combos as allCombos } from "../data/mockData";
import { Trash2, ShoppingBag, Plus, Minus, ArrowRight, RefreshCw, Package } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

export default function CartPage() {
  const { state, dispatch } = useCart();

  const cartTotal = state.items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const deliveryCharge = cartTotal > 499 ? 0 : 49;
  const totalSavings = state.items.reduce((acc, item) => {
    if (item.productId) {
       const p = allProducts.find(prod => prod.id === item.productId);
       if (p) return acc + (p.originalPrice - p.price) * item.quantity;
    }
    return acc;
  }, 0);

  if (state.items.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-4 text-center space-y-10">
        <motion.div 
           initial={{ scale: 0.8, opacity: 0 }}
           animate={{ scale: 1, opacity: 1 }}
           className="relative"
        >
           <div className="absolute inset-0 bg-accent-rose/5 blur-3xl rounded-full" />
           <ShoppingBag size={120} className="text-accent-rose/20 relative" />
           <div className="absolute -bottom-2 -right-2 bg-white p-3 rounded-2xl shadow-xl">
              <Package size={30} className="text-accent-rose" />
           </div>
        </motion.div>
        <div className="space-y-4">
           <h2 className="text-4xl font-serif font-bold text-text-espresso">Your GlowCart is empty</h2>
           <p className="text-text-espresso/50 max-w-xs mx-auto">Your ritual hasn't started yet. Browse our bestsellers to begin your glow journey.</p>
        </div>
        <div className="flex gap-4">
           <Link to="/products" className="px-8 py-4 bg-accent-rose text-white rounded-full font-bold shadow-lg shadow-accent-rose/20">Shop Bestsellers</Link>
           <Link to="/combos" className="px-8 py-4 border-2 border-accent-rose/20 text-accent-rose rounded-full font-bold hover:bg-accent-rose/5 transition-all">Explore Combos</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 bg-pearl-white/30">
      <div className="max-w-7xl mx-auto space-y-12">
        <h1 className="text-5xl font-serif font-bold text-text-espresso">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-8">
            <div className="space-y-6">
              {state.items.map((item) => {
                const product = item.productId ? allProducts.find(p => p.id === item.productId) : null;
                const combo = item.comboId ? allCombos.find(c => c.id === item.comboId) : null;
                const title = product?.name || combo?.name || item.variantLabel;
                const image = product?.images[0] || combo?.image || "https://picsum.photos/200";
                const brand = product?.brand || "GlowCart Exclusive";

                return (
                  <motion.div 
                    key={item.id}
                    layout
                    className="flex flex-col sm:flex-row gap-6 p-6 bg-white rounded-3xl border border-accent-rose/5 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="w-24 h-24 sm:w-32 sm:h-32 bg-base-warm rounded-2xl overflow-hidden shrink-0">
                      <img src={image} alt={title} className="w-full h-full object-cover" />
                    </div>

                    <div className="flex-grow flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                         <div>
                            <p className="text-[10px] uppercase font-extrabold text-accent-rose tracking-widest">{brand}</p>
                            <h3 className="text-xl font-serif font-bold">{title}</h3>
                            <div className="flex flex-wrap gap-2 mt-1">
                               {item.isSubscription && (
                                  <span className="text-[10px] font-bold bg-accent-rose/10 text-accent-rose px-2 py-1 rounded-full flex items-center gap-1 italic">
                                     <RefreshCw size={10} /> Every {item.subscriptionFrequency} Days
                                  </span>
                               )}
                               {item.comboId && (
                                  <span className="text-[10px] font-bold bg-green-50 text-green-700 px-2 py-1 rounded-full flex items-center gap-1">
                                     <ShoppingBag size={10} /> Value Combo
                                  </span>
                               )}
                            </div>
                         </div>
                         <button 
                           onClick={() => dispatch({ type: "REMOVE_ITEM", id: item.id })}
                           className="p-2 text-text-espresso/20 hover:text-red-500 transition-colors"
                         >
                            <Trash2 size={20} />
                         </button>
                      </div>

                      <div className="flex justify-between items-end mt-4">
                         <div className="flex items-center gap-4 bg-base-warm/50 px-3 py-2 rounded-xl border border-accent-rose/5">
                            <button onClick={() => dispatch({ type: "UPDATE_QUANTITY", id: item.id, quantity: Math.max(1, item.quantity - 1) })} className="p-1 hover:text-accent-rose transition-colors">
                               <Minus size={16} />
                            </button>
                            <span className="font-bold text-sm w-4 text-center">{item.quantity}</span>
                            <button onClick={() => dispatch({ type: "UPDATE_QUANTITY", id: item.id, quantity: item.quantity + 1 })} className="p-1 hover:text-accent-rose transition-colors">
                               <Plus size={16} />
                            </button>
                         </div>
                         <div className="text-right">
                            <p className="text-xl font-bold">₹{item.price * item.quantity}</p>
                            {item.quantity > 1 && <p className="text-[10px] text-text-espresso/40 font-bold">₹{item.price} each</p>}
                         </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Reorder History Section */}
            <section className="bg-accent-rose/5 rounded-[2.5rem] p-8 space-y-6">
               <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-serif font-bold flex items-center gap-3">
                     <RefreshCw size={24} className="text-accent-rose" /> Your Past Rituals
                  </h2>
                  <Link to="/orders" className="text-xs font-bold text-accent-rose uppercase hover:underline">View All History</Link>
               </div>
               
               <div className="flex overflow-x-auto gap-4 pb-2 no-scrollbar">
                  {state.reorderHistory.map(pid => {
                    const p = allProducts.find(prod => prod.id === pid);
                    if (!p) return null;
                    return (
                      <div key={pid} className="flex-shrink-0 w-48 bg-white p-4 rounded-2xl shadow-sm border border-accent-rose/5 group">
                         <img src={p.images[0]} className="w-full h-24 object-cover rounded-xl mb-3" alt="" />
                         <div className="space-y-1">
                            <p className="text-[10px] font-bold text-accent-rose truncate uppercase">{p.brand}</p>
                            <p className="text-xs font-bold truncate group-hover:text-accent-rose transition-colors">{p.name}</p>
                            <div className="flex justify-between items-center pt-2">
                               <span className="text-sm font-bold">₹{p.price}</span>
                               <button 
                                 onClick={() => dispatch({ type: "ADD_ITEM", item: { id: Math.random().toString(36).substr(2, 9), productId: p.id, quantity: 1, isSubscription: false, price: p.price } })}
                                 className="p-2 bg-text-espresso text-white rounded-lg hover:bg-accent-rose transition-all"
                               >
                                  <Plus size={16} />
                               </button>
                            </div>
                            <p className="text-[10px] text-text-espresso/40 font-bold pt-1">Last ordered 28 days ago</p>
                         </div>
                      </div>
                    );
                  })}
               </div>
            </section>
          </div>

          {/* Cart Sidebar: Summary */}
          <div className="space-y-6">
            <div className="glass p-8 rounded-[2.5rem] border-2 border-white shadow-2xl sticky top-32 space-y-8">
               <h3 className="font-serif text-2xl font-bold pb-4 border-b border-accent-rose/10">Order Summary</h3>
               
               <div className="space-y-4">
                  <div className="flex justify-between text-text-espresso/60 font-medium">
                     <span>Items Total</span>
                     <span>₹{cartTotal}</span>
                  </div>
                  <div className="flex justify-between text-green-600 font-bold">
                     <span>Total Savings</span>
                     <span>- ₹{totalSavings}</span>
                  </div>
                  <div className="flex justify-between text-text-espresso/60 font-medium pb-4 border-b border-accent-rose/5">
                     <span>Delivery Charge</span>
                     <span className={deliveryCharge === 0 ? "text-green-600 font-bold" : ""}>
                        {deliveryCharge === 0 ? "FREE" : `₹${deliveryCharge}`}
                     </span>
                  </div>
                  <div className="flex justify-between text-2xl font-bold pt-4">
                     <span>Grand Total</span>
                     <span className="text-accent-rose">₹{cartTotal + deliveryCharge}</span>
                  </div>
               </div>

               <div className="space-y-2">
                  <input 
                    type="text" 
                    placeholder="Apply Promo Code"
                    className="w-full px-5 py-4 bg-white/50 border border-accent-rose/10 rounded-2xl outline-none focus:border-accent-rose text-sm font-bold"
                  />
                  <p className="text-[10px] text-accent-rose font-bold uppercase py-2">You're saving ₹{totalSavings} on this ritual!</p>
               </div>

               <button className="w-full py-5 bg-text-espresso text-white rounded-2xl font-bold text-lg hover:bg-accent-rose transition-all flex items-center justify-center gap-3 group shadow-xl">
                  Proceed to Checkout
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
               </button>
               
               <div className="flex justify-center gap-4 py-4 border-t border-accent-rose/5">
                 <img src="https://img.icons8.com/color/48/000000/google-pay.png" className="h-6 grayscale opacity-50" />
                 <img src="https://img.icons8.com/color/48/000000/visa.png" className="h-6 grayscale opacity-50" />
                 <img src="https://img.icons8.com/color/48/000000/mastercard.png" className="h-6 grayscale opacity-50" />
               </div>
            </div>

            <div className="bg-pearl-white p-6 rounded-[2rem] border border-accent-rose/5 text-center">
               <p className="text-xs font-bold text-text-espresso/40 leading-relaxed uppercase tracking-widest">
                  Secure Checkout · Authentic Products · Hand-Packed with Love
               </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
