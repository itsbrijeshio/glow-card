import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { products } from "../data/mockData";
import ProductCard from "../components/ProductCard";
import { motion, AnimatePresence } from "motion/react";
import { Filter, X, ChevronDown, Check } from "lucide-react";
import { cn } from "../lib/utils";

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const activeCategory = searchParams.get("category") || "all";
  const activeConcern = searchParams.get("concern") || "all";
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("best-match");

  const brands = Array.from(new Set(products.map(p => p.brand)));
  const categories = ["all", "skincare", "makeup", "haircare", "fragrance", "lipcare"];
  const concerns = ["all", "acne", "pigmentation", "anti-aging", "hydration", "sun protection"];

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const catMatch = activeCategory === "all" || p.category === activeCategory;
      const concernMatch = activeConcern === "all" || p.skinConcern.map(c => c.toLowerCase()).includes(activeConcern);
      const brandMatch = selectedBrands.length === 0 || selectedBrands.includes(p.brand);
      return catMatch && concernMatch && brandMatch;
    }).sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      if (sortBy === "newest") return b.id.localeCompare(a.id);
      return 0;
    });
  }, [activeCategory, activeConcern, selectedBrands, sortBy]);

  const toggleBrand = (brand: string) => {
    setSelectedBrands(prev => 
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    );
  };

  return (
    <div className="min-h-screen pt-12 pb-24">
      {/* Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="mesh-gradient rounded-[3rem] p-12 lg:p-20 text-center border border-accent-rose/10 pointer-events-none noise-texture overflow-hidden">
           <motion.h1 
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             className="text-5xl md:text-7xl font-serif font-bold text-text-espresso"
           >
             Explore All Products
           </motion.h1>
           <p className="mt-4 text-text-espresso/60 font-medium">Authentically curated for your glow.</p>
        </div>

        {/* Quick Concerns */}
        <div className="flex flex-wrap justify-center gap-3 mt-12">
          {concerns.map(c => (
            <button
              key={c}
              onClick={() => {
                const params = new URLSearchParams(searchParams);
                if (c === "all") params.delete("concern"); else params.set("concern", c);
                setSearchParams(params);
              }}
              className={cn(
                "px-6 py-2 rounded-full border text-sm font-bold transition-all",
                activeConcern === c 
                  ? "bg-accent-rose text-white border-accent-rose shadow-lg shadow-accent-rose/20" 
                  : "bg-white text-text-espresso/60 border-accent-rose/10 hover:border-accent-rose/30"
              )}
            >
              {c.charAt(0).toUpperCase() + c.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters - Desktop */}
          <aside className="hidden lg:block w-64 space-y-8 sticky top-32 h-fit">
            <div className="space-y-4">
               <h3 className="flex items-center gap-2 font-serif text-xl font-bold border-b border-accent-rose/10 pb-4">
                  <Filter size={20} className="text-accent-rose" /> Filters
               </h3>
               
               {/* Category */}
               <div className="space-y-3">
                  <p className="text-xs font-bold uppercase tracking-widest text-text-espresso/40">Category</p>
                  <div className="flex flex-col gap-2">
                    {categories.map(cat => (
                      <button
                        key={cat}
                        onClick={() => {
                           const params = new URLSearchParams(searchParams);
                           if (cat === "all") params.delete("category"); else params.set("category", cat);
                           setSearchParams(params);
                        }}
                        className={cn(
                          "text-left text-sm font-semibold py-1 hover:text-accent-rose transition-colors flex justify-between items-center",
                          activeCategory === cat ? "text-accent-rose" : "text-text-espresso/60"
                        )}
                      >
                        {cat.charAt(0).toUpperCase() + cat.slice(1)}
                        {activeCategory === cat && <Check size={14} />}
                      </button>
                    ))}
                  </div>
               </div>

               {/* Brands */}
               <div className="space-y-3 pt-6">
                  <p className="text-xs font-bold uppercase tracking-widest text-text-espresso/40">Brand</p>
                  <div className="space-y-2">
                    {brands.map(brand => (
                      <label key={brand} className="flex items-center gap-3 cursor-pointer group">
                         <div 
                           onClick={() => toggleBrand(brand)}
                           className={cn(
                             "w-5 h-5 rounded border-2 transition-all flex items-center justify-center",
                             selectedBrands.includes(brand) ? "bg-accent-rose border-accent-rose" : "border-accent-rose/20 bg-white group-hover:border-accent-rose/40"
                           )}
                         >
                            {selectedBrands.includes(brand) && <Check size={12} className="text-white" />}
                         </div>
                         <span className={cn("text-sm font-semibold", selectedBrands.includes(brand) ? "text-text-espresso" : "text-text-espresso/60")}>
                           {brand}
                         </span>
                      </label>
                    ))}
                  </div>
               </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 space-y-8">
            <div className="flex justify-between items-center bg-pearl-white p-4 rounded-2xl border border-accent-rose/5">
               <p className="text-sm font-bold text-text-espresso/50">Showing {filteredProducts.length} results</p>
               <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-text-espresso/40 uppercase tracking-widest">Sort By</span>
                  <select 
                    className="bg-transparent text-sm font-bold text-text-espresso outline-none"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                     <option value="best-match">Best Match</option>
                     <option value="newest">Newest First</option>
                     <option value="price-low">Price: Low to High</option>
                     <option value="price-high">Price: High to Low</option>
                  </select>
               </div>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProducts.map(p => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            ) : (
              <div className="py-32 text-center space-y-4">
                 <div className="w-20 h-20 bg-accent-rose/5 rounded-full flex items-center justify-center mx-auto text-accent-rose">
                    <Filter size={32} />
                 </div>
                 <h3 className="font-serif text-2xl font-bold">No results found</h3>
                 <p className="text-text-espresso/50">Try adjusting your filters or category.</p>
                 <button 
                   onClick={() => {
                      setSearchParams({});
                      setSelectedBrands([]);
                   }}
                   className="px-8 py-3 bg-text-espresso text-white rounded-xl font-bold"
                 >
                    Reset All Filters
                 </button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
