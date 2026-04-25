import { Search, Filter, Eye, Download } from "lucide-react";
import { RECENT_ORDERS } from "../../data";
import { useState } from "react";

export default function OrdersManagement() {
  const [activeTab, setActiveTab] = useState("All");
  const tabs = ["All", "Pending", "Confirmed", "Shipping", "Delivered", "Cancelled"];

  const filteredOrders = activeTab === "All" 
    ? RECENT_ORDERS 
    : RECENT_ORDERS.filter(o => o.status === activeTab);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-2xl font-black uppercase tracking-wider text-zinc-900 mb-2">Orders Management</h1>
          <p className="text-sm font-medium text-zinc-500">Track and fulfill customer orders.</p>
        </div>
        <button className="bg-black text-white px-6 py-3 rounded-lg text-xs font-black uppercase tracking-widest hover:bg-zinc-800 transition-colors flex items-center space-x-2">
          <Download size={16} />
          <span>Export CSV</span>
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-zinc-100 overflow-hidden">
        {/* Tabs */}
        <div className="border-b border-zinc-200 px-4 flex space-x-8 overflow-x-auto no-scrollbar">
           {tabs.map(tab => (
             <button 
               key={tab}
               onClick={() => setActiveTab(tab)}
               className={`py-4 text-xs font-black uppercase tracking-widest whitespace-nowrap transition-colors border-b-2 ${activeTab === tab ? 'border-amber-500 text-amber-600' : 'border-transparent text-zinc-500 hover:text-zinc-800 hover:border-zinc-300'}`}
             >
               {tab}
             </button>
           ))}
        </div>

        {/* Toolbar */}
        <div className="p-4 border-b border-zinc-100 flex flex-col sm:flex-row justify-between gap-4">
           <div className="relative w-full sm:w-96">
             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-zinc-400">
               <Search size={16} />
             </div>
             <input 
               type="text" 
               className="w-full border-2 border-zinc-200 rounded-lg bg-zinc-50 pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-amber-500 focus:bg-white transition-colors" 
               placeholder="Search by Order ID or Customer..." 
             />
           </div>
           <div className="flex space-x-2">
             <button className="flex items-center space-x-2 border-2 border-zinc-200 rounded-lg px-4 py-2 text-xs font-bold uppercase tracking-widest text-zinc-600 hover:border-zinc-400 hover:text-zinc-900 transition-colors">
               <Filter size={14} />
               <span>Filter Date</span>
             </button>
           </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-zinc-50 text-[10px] font-black uppercase tracking-widest text-zinc-500">
                <th className="px-6 py-4">Order ID</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Total</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 text-sm font-medium">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-zinc-50/50 transition-colors">
                  <td className="px-6 py-4 font-bold text-zinc-900">{order.id}</td>
                  <td className="px-6 py-4 text-zinc-500">{order.date}</td>
                  <td className="px-6 py-4 text-zinc-900">{order.customer}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                      order.status === 'Pending' ? 'bg-amber-100 text-amber-700' :
                      order.status === 'Confirmed' ? 'bg-blue-100 text-blue-700' :
                      order.status === 'Shipping' ? 'bg-purple-100 text-purple-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-bold text-zinc-900">${order.amount}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end space-x-3">
                      <button className="text-zinc-600 hover:text-amber-600 transition-colors bg-zinc-100 p-2 rounded-lg" title="View Details">
                        <Eye size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {filteredOrders.length === 0 && (
            <div className="p-8 text-center text-zinc-500 font-medium">
              No orders found for the selected filter.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
