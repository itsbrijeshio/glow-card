import { motion } from "motion/react";
import { ArrowRight, Star, Sparkles, CheckCircle2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { products, combos } from "../data/mockData";
import ProductCard from "../components/ProductCard";
import ComboCard from "../components/ComboCard";
import { useState } from "react";

export default function HomePage() {
  const navigate = useNavigate();
  const [subFreq, setSubFreq] = useState<number>(30);

  const bestsellers = products.filter(p => p.isBestseller).slice(0, 4);
  const concerns = ["Acne", "Dry Skin", "Anti-Aging", "Dark Spots", "Oily Skin", "Sensitive"];

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 mesh-gradient px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 space-y-8 text-center lg:text-left z-10"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-sm border border-accent-rose/10 rounded-full shadow-sm">
               <span className="relative flex h-2 w-2">
                 <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-rose opacity-75"></span>
                 <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-rose"></span>
               </span>
               <span className="text-xs font-bold text-accent-rose uppercase tracking-widest">✨ New Arrivals This Week</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-text-espresso leading-[1.1]">
              Your Skin <br /> Deserves <span className="text-accent-rose italic">the Best.</span>
            </h1>

            <p className="max-w-md mx-auto lg:mx-0 text-lg text-text-espresso/70 font-medium">
              Authentic beauty rituals curated for your unique skin identity. Explore mall-brand deals and exclusive kits.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
               <Link 
                 to="/products"
                 className="w-full sm:w-auto px-8 py-4 bg-accent-rose text-white rounded-full font-bold text-lg hover:shadow-xl hover:shadow-accent-rose/20 transition-all flex items-center justify-center gap-2 group"
               >
                 Shop Bestsellers
                 <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
               </Link>
               <Link 
                 to="/combos"
                 className="w-full sm:w-auto px-8 py-4 bg-white/50 backdrop-blur-sm border-2 border-accent-rose text-accent-rose rounded-full font-bold text-lg hover:bg-accent-rose hover:text-white transition-all flex items-center justify-center"
               >
                 Explore Combos
               </Link>
            </div>
          </motion.div>

          {/* Hero Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="flex-1 relative"
          >
             <div className="relative aspect-square max-w-[500px] mx-auto group">
                {/* Background Blobs */}
                <div className="absolute -inset-4 bg-gradient-to-tr from-accent-rose/20 to-transparent blur-3xl rounded-full" />
                <img 
                  src="https://picsum.photos/seed/glow-hero/800/1000" 
                  alt="Luxury Serum"
                  className="w-full h-full object-cover rounded-[3rem] shadow-2xl relative z-10"
                />
                {/* Floaties */}
                <motion.div 
                  animate={{ y: [0, -20, 0] }}
                  transition={{ repeat: Infinity, duration: 4 }}
                  className="absolute -top-6 -right-6 glass p-4 rounded-2xl z-20 shadow-xl"
                >
                   <div className="flex items-center gap-2">
                      <div className="p-2 bg-green-100 rounded-lg text-green-600"><CheckCircle2 size={16} /></div>
                      <div className="text-xs font-bold whitespace-nowrap">Dermatologically<br/>Tested Product</div>
                   </div>
                </motion.div>
             </div>
          </motion.div>
        </div>
      </section>

      {/* Marquee Stripe */}
      <div className="bg-text-espresso text-base-warm py-4 overflow-hidden relative border-y border-white/10">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
          className="flex whitespace-nowrap gap-12 font-bold text-xs uppercase tracking-[0.3em]"
        >
          {Array(10).fill(0).map((_, i) => (
            <span key={i} className="flex items-center gap-4">
              <span>Free Shipping above ₹499</span>
              <span className="text-accent-rose">•</span>
              <span>Authentic Products Only</span>
              <span className="text-accent-rose">•</span>
              <span>Mall Brand Deals</span>
              <span className="text-accent-rose">•</span>
              <span>Combo Savings up to 40%</span>
              <span className="text-accent-rose">•</span>
            </span>
          ))}
        </motion.div>
      </div>

      {/* Shop By Category */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
           <div className="space-y-2">
              <h2 className="text-4xl md:text-5xl font-bold font-serif">Curated Collections</h2>
              <p className="text-text-espresso/50">Find exactly what your ritual is missing.</p>
           </div>
        </div>
        
        <div className="flex overflow-x-auto pb-8 gap-4 no-scrollbar -mx-4 px-4">
          {["Skincare", "Makeup", "Haircare", "Fragrances", "Lip Care", "Combos & Kits"].map((cat) => (
            <Link 
              key={cat}
              to={`/products?category=${cat.toLowerCase().replace(/ & /g, "-")}`}
              className="flex-shrink-0 px-8 py-5 glass rounded-3xl group hover:bg-accent-rose transition-all border border-accent-rose/5"
            >
               <span className="text-lg font-bold group-hover:text-white transition-colors">{cat}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Bestsellers */}
      <section className="py-24 bg-pearl-white noise-texture">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex items-center gap-3 mb-12">
              <div className="p-3 bg-accent-rose/10 rounded-2xl text-accent-rose"><Star size={24} className="fill-accent-rose" /></div>
              <h2 className="text-4xl md:text-5xl font-bold font-serif">Most Loved Bestsellers</h2>
           </div>
           
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
             {bestsellers.map(product => (
               <ProductCard key={product.id} product={product} />
             ))}
           </div>
        </div>
      </section>

      {/* Combos Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-serif">Better Together — Save More</h2>
          <p className="text-text-espresso/50 max-w-xl">Curated routines designed by experts to give you maximum results with minimum effort.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {combos.slice(0, 4).map(combo => (
            <ComboCard key={combo.id} combo={combo} />
          ))}
        </div>

        <div className="mt-12 text-center">
           <Link to="/combos" className="inline-flex items-center gap-2 text-accent-rose font-bold hover:underline">
              View All Combo Sets <ArrowRight size={18} />
           </Link>
        </div>
      </section>

      {/* Subscribe & Save */}
      <section className="py-24 bg-base-warm overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-accent-rose/5 -skew-x-12 translate-x-1/2" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                 <h2 className="text-4xl md:text-6xl font-bold font-serif leading-tight">Never Run Out — <br /> <span className="text-accent-rose">Subscribe & Save</span></h2>
                 <p className="text-lg text-text-espresso/60 font-medium leading-relaxed">
                   Get your daily essentials delivered on autopilot. Save an extra 15% on every order and prioritize your skin health without the hassle.
                 </p>
                 <ul className="space-y-4">
                   {[
                     "Cancel, skip or pause any time",
                     "Automatic delivery every 30-60 days",
                     "Best price guarantee on subscriptions",
                     "Early access to limited launches"
                   ].map((item, i) => (
                     <li key={i} className="flex items-center gap-3 font-semibold text-text-espresso/80">
                        <CheckCircle2 size={20} className="text-accent-rose" />
                        {item}
                     </li>
                   ))}
                 </ul>
                 <button className="px-10 py-4 bg-text-espresso text-white rounded-2xl font-bold hover:bg-accent-rose transition-all">
                    Start Your Subscription
                 </button>
              </div>

              <div className="glass rounded-[3rem] p-8 space-y-8 relative">
                 <div className="absolute -top-12 -left-12 p-6 bg-white rounded-3xl shadow-2xl rotate-3">
                    <span className="text-4xl font-serif font-bold text-accent-rose">15% OFF</span>
                    <p className="text-xs uppercase tracking-widest font-bold opacity-40">Forever Discount</p>
                 </div>
                 
                 <div className="flex gap-6 items-center border-b border-accent-rose/10 pb-8">
                    <img src={products[0].images[0]} className="w-24 h-24 object-cover rounded-2xl shadow-lg" alt="" />
                    <div className="space-y-1">
                       <h4 className="font-serif text-xl font-bold">{products[0].name}</h4>
                       <p className="text-xs font-bold text-accent-rose">RECURRING ORDER</p>
                    </div>
                 </div>

                 <div className="space-y-6">
                    <div className="flex justify-between items-center bg-white/50 p-4 rounded-2xl">
                       <span className="font-bold">Delivery Frequency</span>
                       <select 
                         className="bg-transparent font-bold text-accent-rose outline-none cursor-pointer"
                         value={subFreq}
                         onChange={(e) => setSubFreq(Number(e.target.value))}
                       >
                          <option value={30}>Every 30 Days</option>
                          <option value={45}>Every 45 Days</option>
                          <option value={60}>Every 60 Days</option>
                       </select>
                    </div>

                    <div className="space-y-2">
                       <div className="flex justify-between font-medium">
                          <span>One-time price</span>
                          <span className="line-through opacity-40">₹{products[0].originalPrice}</span>
                       </div>
                       <div className="flex justify-between text-2xl font-bold">
                          <span>Subscription Price</span>
                          <span className="text-accent-rose">₹{Math.round(products[0].price * 0.85)}</span>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Skin Concern Quick Shop */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-serif font-bold mb-12">Shop by Skin Concern</h2>
        <div className="flex flex-wrap justify-center gap-4">
          {concerns.map(concern => (
            <button 
              key={concern}
              onClick={() => navigate(`/products?concern=${concern.toLowerCase()}`)}
              className="px-8 py-4 bg-pearl-white border-2 border-accent-rose/10 rounded-full text-lg font-bold hover:border-accent-rose hover:text-accent-rose transition-all hover:-translate-y-1"
            >
               {concern}
            </button>
          ))}
        </div>
      </section>

      {/* Brand Shelf */}
      <section className="py-16 bg-white border-y border-accent-rose/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex flex-wrap justify-center items-center gap-x-16 gap-y-8 opacity-30 group">
             {["Lakme", "Maybelline", "L'Oréal", "Mamaearth", "Minimalist", "Plum", "Dot & Key", "Forest Essentials"].map(brand => (
               <span key={brand} className="text-2xl font-serif font-medium tracking-widest hover:opacity-100 transition-opacity cursor-default">{brand}</span>
             ))}
           </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-2">
           <div className="flex justify-center gap-1 mb-4">
             {Array(5).fill(0).map((_, i) => <Star key={i} size={20} className="fill-accent-rose text-accent-rose" />)}
           </div>
           <h2 className="text-4xl font-serif font-bold italic underline decoration-accent-rose/30">"Rated 4.8/5 by 12,400+ beauty lovers"</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           {[
             { name: "Ananya S.", text: "The Vitamin C serum is literally magic. My dark spots faded in 2 weeks!", role: "Verified Buyer" },
             { name: "Priya M.", text: "GlowCart combos are so well thought out. I saved ₹800 on my morning routine.", role: "Skin Enthusiast" },
             { name: "Riya K.", text: "Subscription service is seamless. I never have to worry about my moisturizer running out.", role: "Repeat Customer" }
           ].map((rev, i) => (
             <motion.div 
               key={i} 
               whileHover={{ scale: 1.02 }}
               className="glass p-8 rounded-[2rem] space-y-4 italic relative"
             >
                <div className="absolute top-6 left-6 text-6xl text-accent-rose/10 font-serif leading-none">“</div>
                <p className="text-lg relative z-10 font-medium">"{rev.text}"</p>
                <div className="pt-4 flex items-center gap-3 not-italic">
                   <div className="w-10 h-10 bg-accent-rose/20 rounded-full border border-accent-rose/10" />
                   <div>
                      <p className="font-bold text-sm">{rev.name}</p>
                      <p className="text-[10px] uppercase tracking-wider font-bold opacity-40">{rev.role}</p>
                   </div>
                </div>
             </motion.div>
           ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
         <div className="glass rounded-[3rem] p-12 lg:p-20 relative overflow-hidden text-center bg-gradient-to-br from-accent-rose/20 to-pearl-white">
            <div className="absolute top-0 left-0 w-32 h-32 bg-white blur-3xl rounded-full opacity-50" />
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-accent-rose blur-3xl rounded-full opacity-10" />
            
            <div className="relative z-10 max-w-2xl mx-auto space-y-8">
               <Sparkles className="mx-auto text-accent-rose" size={40} />
               <div className="space-y-4">
                  <h2 className="text-4xl md:text-5xl font-serif font-bold italic">Get Early Access to Deals</h2>
                  <p className="text-text-espresso/60 font-medium tracking-wide">Join 50,000+ GlowCart members. No spam, just beauty secrets.</p>
               </div>
               
               <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
                  <input 
                    type="email" 
                    placeholder="Enter your email"
                    className="flex-grow px-8 py-4 bg-white/50 backdrop-blur-md rounded-2xl border-2 border-accent-rose/10 outline-none focus:border-accent-rose transition-colors"
                  />
                  <button className="px-8 py-4 bg-text-espresso text-white rounded-2xl font-bold hover:bg-accent-rose shadow-lg hover:shadow-accent-rose/20 transition-all">
                    Join GlowCart
                  </button>
               </form>
               <p className="text-xs font-bold text-text-espresso/30 uppercase tracking-[0.2em]">Unsubscribe at any time</p>
            </div>
         </div>
      </section>
    </div>
  );
}
