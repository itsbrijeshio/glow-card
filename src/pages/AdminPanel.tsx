import { useState } from "react";
import { products, combos } from "../data/mockData";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Cell, PieChart, Pie } from "recharts";
import { LayoutDashboard, Package, ShoppingBag, Users, Settings, Plus, Search, MoreVertical, TrendingUp, AlertCircle, CheckCircle2, Clock } from "lucide-react";
import { cn } from "../lib/utils";

const stats = [
  { label: "Total Revenue", value: "₹4,52,890", trend: "+12.5%", color: "bg-accent-rose" },
  { label: "Active Subscriptions", value: "842", trend: "+5.2%", color: "bg-green-500" },
  { label: "Pending Orders", value: "24", trend: "Normal", color: "bg-blue-500" },
  { label: "Reorder Rate", value: "68%", trend: "+8.1%", color: "bg-purple-500" },
];

const data = [
  { name: "Day 1", revenue: 4000, orders: 12 },
  { name: "Day 5", revenue: 7000, orders: 18 },
  { name: "Day 10", revenue: 5000, orders: 15 },
  { name: "Day 15", revenue: 9000, orders: 24 },
  { name: "Day 20", revenue: 12000, orders: 32 },
  { name: "Day 25", revenue: 8000, orders: 21 },
  { name: "Day 30", revenue: 11000, orders: 28 },
];

const categoryData = [
  { name: "Skincare", value: 45 },
  { name: "Makeup", value: 25 },
  { name: "Haircare", value: 20 },
  { name: "Combos", value: 10 },
];

const COLORS = ["#C8836A", "#1C1008", "#FDF6F0", "#FFFAF7"];

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <div className="flex min-h-screen bg-pearl-white/30 text-text-espresso">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-accent-rose/10 flex flex-col sticky top-0 h-screen">
        <div className="p-8 border-b border-accent-rose/5">
           <div className="flex flex-col">
              <span className="font-serif text-2xl font-bold text-accent-rose">GlowCart</span>
              <span className="text-[10px] font-bold uppercase tracking-widest opacity-40">Admin Dashboard</span>
           </div>
        </div>
        
        <nav className="flex-grow p-6 space-y-4">
           {[
             { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
             { id: "products", label: "Products", icon: Package },
             { id: "combos", label: "Combos", icon: ShoppingBag },
             { id: "customers", label: "Customers", icon: Users },
             { id: "settings", label: "Settings", icon: Settings },
           ].map(item => (
             <button 
               key={item.id}
               onClick={() => setActiveTab(item.id)}
               className={cn(
                 "w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-all",
                 activeTab === item.id ? "bg-accent-rose text-white shadow-lg shadow-accent-rose/20" : "text-text-espresso/50 hover:bg-accent-rose/5 hover:text-accent-rose"
               )}
             >
                <item.icon size={20} />
                {item.label}
             </button>
           ))}
        </nav>

        <div className="p-8 border-t border-accent-rose/5 text-xs font-bold text-text-espresso/30 uppercase tracking-tighter text-center">
           Admin v1.2.4
        </div>
      </aside>

      {/* Content */}
      <main className="flex-1 p-10 overflow-y-auto">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
           <div>
              <h1 className="text-4xl font-serif font-bold capitalize">{activeTab}</h1>
              <p className="text-text-espresso/50 text-sm font-medium">Welcome back, Admin. Here's what's happening today.</p>
           </div>
           
           <div className="flex gap-4">
              <div className="relative">
                 <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-espresso/30" />
                 <input 
                   type="text" 
                   placeholder="Search..."
                   className="pl-11 pr-4 py-3 bg-white border border-accent-rose/10 rounded-xl outline-none focus:border-accent-rose text-sm font-bold w-64 shadow-sm"
                 />
              </div>
              <button className="px-6 py-3 bg-text-espresso text-white rounded-xl font-bold flex items-center gap-2 hover:bg-accent-rose transition-all">
                 <Plus size={18} /> Add New
              </button>
           </div>
        </header>

        {activeTab === "dashboard" && (
          <div className="space-y-10">
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, i) => (
                <div key={i} className="bg-white p-8 rounded-3xl border border-accent-rose/5 shadow-sm space-y-4">
                   <div className="flex justify-between items-center">
                      <p className="text-xs font-bold text-text-espresso/40 uppercase tracking-widest">{stat.label}</p>
                      <span className={cn("text-[10px] font-extrabold px-2 py-0.5 rounded-full text-white", stat.color)}>
                         {stat.trend}
                      </span>
                   </div>
                   <p className="text-3xl font-serif font-bold">{stat.value}</p>
                </div>
              ))}
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-accent-rose/5 shadow-sm space-y-8">
                 <div className="flex justify-between items-center">
                    <h3 className="text-xl font-serif font-bold">Revenue & Growth</h3>
                    <TrendingUp size={20} className="text-accent-rose" />
                 </div>
                 <div className="h-80 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                       <BarChart data={data}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#C8836A20" />
                          <XAxis dataKey="name" stroke="#1C100850" fontSize={12} tickLine={false} axisLine={false} />
                          <YAxis stroke="#1C100850" fontSize={12} tickLine={false} axisLine={false} />
                          <Tooltip 
                            contentStyle={{ backgroundColor: "#FDF6F0", border: "none", borderRadius: "1rem", boxShadow: "0 10px 20px rgba(200,131,106,0.1)" }}
                            itemStyle={{ fontWeight: "bold", fontSize: "12px" }}
                          />
                          <Bar dataKey="revenue" fill="#C8836A" radius={[10, 10, 0, 0]} />
                       </BarChart>
                    </ResponsiveContainer>
                 </div>
              </div>

              <div className="bg-white p-8 rounded-3xl border border-accent-rose/5 shadow-sm space-y-8">
                 <h3 className="text-xl font-serif font-bold">Category Sales</h3>
                 <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                       <PieChart>
                          <Pie 
                            data={categoryData} 
                            cx="50%" 
                            cy="50%" 
                            innerRadius={60} 
                            outerRadius={80} 
                            paddingAngle={5} 
                            dataKey="value"
                            stroke="none"
                          >
                             {categoryData.map((entry, index) => (
                               <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                             ))}
                          </Pie>
                          <Tooltip />
                       </PieChart>
                    </ResponsiveContainer>
                 </div>
                 <div className="space-y-3">
                    {categoryData.map((cat, i) => (
                      <div key={i} className="flex justify-between items-center text-sm font-bold">
                         <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                            <span className="text-text-espresso/60">{cat.name}</span>
                         </div>
                         <span>{cat.value}%</span>
                      </div>
                    ))}
                 </div>
              </div>
            </div>

            {/* Bottom Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
               {/* Recent Orders */}
               <div className="bg-white p-8 rounded-3xl border border-accent-rose/5 shadow-sm space-y-6">
                  <h3 className="text-xl font-serif font-bold">Recent Orders</h3>
                  <div className="space-y-4">
                     {[
                       { id: "#8291", customer: "Amrita Kaur", date: "Today, 2:30 PM", status: "In Shipping", amount: "₹1,499" },
                       { id: "#8290", customer: "Siddharth Raj", date: "Today, 11:15 AM", status: "Processing", amount: "₹899" },
                       { id: "#8289", customer: "Mehak Jain", date: "Yesterday", status: "Delivered", amount: "₹3,450" },
                     ].map((order, i) => (
                       <div key={i} className="flex items-center justify-between p-4 bg-pearl-white/30 rounded-2xl">
                          <div className="flex items-center gap-4">
                             <div className="w-10 h-10 bg-accent-rose italic flex items-center justify-center text-white rounded-xl font-bold">{order.id[1]}</div>
                             <div>
                                <p className="font-bold text-sm">{order.customer}</p>
                                <p className="text-[10px] text-text-espresso/40 font-bold uppercase">{order.date}</p>
                             </div>
                          </div>
                          <div className="text-right">
                             <p className="font-bold text-sm">{order.amount}</p>
                             <p className="text-[10px] font-extrabold uppercase text-accent-rose">{order.status}</p>
                          </div>
                       </div>
                     ))}
                  </div>
               </div>

               {/* Alerts */}
               <div className="bg-white p-8 rounded-3xl border border-accent-rose/5 shadow-sm space-y-6">
                  <h3 className="text-xl font-serif font-bold">System Alerts</h3>
                  <div className="space-y-4">
                     <div className="flex items-start gap-4 p-4 bg-orange-50 rounded-2xl border border-orange-100">
                        <AlertCircle className="text-orange-500 shrink-0" size={20} />
                        <div>
                           <p className="text-sm font-bold text-orange-900">Low Stock Warning</p>
                           <p className="text-xs text-orange-700/70">"Vitamin C Brightening Serum" has only 5 units left.</p>
                        </div>
                     </div>
                     <div className="flex items-start gap-4 p-4 bg-green-50 rounded-2xl border border-green-100">
                        <CheckCircle2 className="text-green-500 shrink-0" size={20} />
                        <div>
                           <p className="text-sm font-bold text-green-900">Subscription Renewals</p>
                           <p className="text-xs text-green-700/70">142 subscription orders successfully dispatched today.</p>
                        </div>
                     </div>
                     <div className="flex items-start gap-4 p-4 bg-blue-50 rounded-2xl border border-blue-100">
                        <Clock className="text-blue-500 shrink-0" size={20} />
                        <div>
                           <p className="text-sm font-bold text-blue-900">Pending Review</p>
                           <p className="text-xs text-blue-700/70">12 customer reviews waiting for moderation.</p>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
          </div>
        )}
        
        {activeTab === "products" && (
           <div className="bg-white rounded-3xl border border-accent-rose/5 shadow-sm overflow-hidden">
              <table className="w-full text-left">
                 <thead className="bg-base-warm/50 border-b border-accent-rose/10">
                    <tr>
                       <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-text-espresso/40">Product</th>
                       <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-text-espresso/40">Category</th>
                       <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-text-espresso/40">Price</th>
                       <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-text-espresso/40">Stock</th>
                       <th className="px-8 py-5 text-xs font-bold uppercase tracking-widest text-text-espresso/40">Actions</th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-accent-rose/5">
                    {products.slice(0, 10).map(p => (
                       <tr key={p.id} className="hover:bg-pearl-white transition-colors">
                          <td className="px-8 py-5">
                             <div className="flex items-center gap-4">
                                <img src={p.images[0]} className="w-12 h-12 rounded-xl object-cover" alt="" />
                                <div>
                                   <p className="font-bold text-sm">{p.name}</p>
                                   <p className="text-[10px] text-text-espresso/40 font-bold uppercase tracking-tighter">{p.brand}</p>
                                </div>
                             </div>
                          </td>
                          <td className="px-8 py-5 capitalize text-sm font-semibold">{p.category}</td>
                          <td className="px-8 py-5 font-bold">₹{p.price}</td>
                          <td className="px-8 py-5">
                             <span className={cn(
                                "px-3 py-1 rounded-full text-[10px] font-extrabold",
                                p.stock < 20 ? "bg-red-50 text-red-600" : "bg-green-50 text-green-600"
                             )}>
                                {p.stock} Units
                             </span>
                          </td>
                          <td className="px-8 py-5">
                             <button className="p-2 text-text-espresso/30 hover:text-accent-rose"><MoreVertical size={18} /></button>
                          </td>
                       </tr>
                    ))}
                 </tbody>
              </table>
           </div>
        )}
      </main>
    </div>
  );
}
