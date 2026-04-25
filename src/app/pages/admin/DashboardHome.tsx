import { Package, ShoppingCart, DollarSign, Users, AlertTriangle } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { ADMIN_STATS, REVENUE_DATA, RECENT_ORDERS } from "../../data";

export default function DashboardHome() {
  const statCards = [
    { title: "Total Revenue", value: `$${ADMIN_STATS.revenue.toLocaleString()}`, icon: <DollarSign size={24} />, color: "text-green-500", bg: "bg-green-50" },
    { title: "Total Orders", value: ADMIN_STATS.totalOrders.toLocaleString(), icon: <ShoppingCart size={24} />, color: "text-blue-500", bg: "bg-blue-50" },
    { title: "Total Products", value: ADMIN_STATS.totalProducts, icon: <Package size={24} />, color: "text-purple-500", bg: "bg-purple-50" },
    { title: "Low Stock", value: ADMIN_STATS.lowStock, icon: <AlertTriangle size={24} />, color: "text-red-500", bg: "bg-red-50" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-black uppercase tracking-wider text-zinc-900 mb-2">Dashboard Overview</h1>
        <p className="text-sm font-medium text-zinc-500">Welcome back, here is what's happening with your store today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-xl border border-zinc-100 shadow-sm flex items-center space-x-4">
            <div className={`w-14 h-14 rounded-full flex items-center justify-center ${stat.bg} ${stat.color}`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-1">{stat.title}</p>
              <h3 className="text-2xl font-black text-zinc-900">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-zinc-100 shadow-sm">
           <div className="flex justify-between items-center mb-6">
             <h2 className="text-sm font-black uppercase tracking-widest text-zinc-900">Revenue Analytics</h2>
             <select className="text-xs border-zinc-200 rounded-md bg-zinc-50 px-3 py-1 font-medium text-zinc-600">
               <option>This Week</option>
               <option>This Month</option>
               <option>This Year</option>
             </select>
           </div>
           <div className="h-[300px] w-full">
             <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={REVENUE_DATA} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#71717a' }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#71717a' }} tickFormatter={(value) => `$${value/1000}k`} />
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e4e4e7" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#18181b', borderRadius: '8px', border: 'none', color: '#fff' }}
                    itemStyle={{ color: '#D4AF37', fontWeight: 'bold' }}
                    formatter={(value: number) => [`$${value}`, 'Revenue']}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#D4AF37" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                </AreaChart>
             </ResponsiveContainer>
           </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-white p-6 rounded-xl border border-zinc-100 shadow-sm">
           <div className="flex justify-between items-center mb-6">
             <h2 className="text-sm font-black uppercase tracking-widest text-zinc-900">Recent Orders</h2>
             <button className="text-[10px] font-bold uppercase tracking-widest text-amber-600 hover:text-amber-700">View All</button>
           </div>
           
           <div className="space-y-6">
              {RECENT_ORDERS.map((order, idx) => (
                <div key={idx} className="flex justify-between items-center pb-4 border-b border-zinc-50 last:border-0 last:pb-0">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-600 font-bold text-xs uppercase">
                       {order.customer.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-zinc-900">{order.customer}</p>
                      <p className="text-[10px] text-zinc-500 font-medium">{order.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-black text-zinc-900 mb-1">${order.amount}</p>
                    <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-full ${
                      order.status === 'Pending' ? 'bg-amber-100 text-amber-700' :
                      order.status === 'Confirmed' ? 'bg-blue-100 text-blue-700' :
                      order.status === 'Shipping' ? 'bg-purple-100 text-purple-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {order.status}
                    </span>
                  </div>
                </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
}
