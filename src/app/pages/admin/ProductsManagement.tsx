import { Plus, Search, Edit2, Trash2, Filter } from "lucide-react";
import { ASKAR_PRODUCTS } from "../../data";
import { useState } from "react";

export default function ProductsManagement() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProducts = ASKAR_PRODUCTS.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-2xl font-black uppercase tracking-wider text-zinc-900 mb-2">Products Management</h1>
          <p className="text-sm font-medium text-zinc-500">Manage your inventory, prices, and categories.</p>
        </div>
        <button className="bg-black text-white px-6 py-3 rounded-lg text-xs font-black uppercase tracking-widest hover:bg-amber-500 transition-colors flex items-center space-x-2">
          <Plus size={16} />
          <span>Add Product</span>
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-zinc-100 overflow-hidden">
        {/* Toolbar */}
        <div className="p-4 border-b border-zinc-100 flex flex-col sm:flex-row justify-between gap-4">
           <div className="relative w-full sm:w-96">
             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-zinc-400">
               <Search size={16} />
             </div>
             <input 
               type="text" 
               className="w-full border-2 border-zinc-200 rounded-lg bg-zinc-50 pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-amber-500 focus:bg-white transition-colors" 
               placeholder="Search products..." 
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
             />
           </div>
           <div className="flex space-x-2">
             <button className="flex items-center space-x-2 border-2 border-zinc-200 rounded-lg px-4 py-2 text-xs font-bold uppercase tracking-widest text-zinc-600 hover:border-zinc-400 hover:text-zinc-900 transition-colors">
               <Filter size={14} />
               <span>Filter</span>
             </button>
           </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-zinc-50 text-[10px] font-black uppercase tracking-widest text-zinc-500">
                <th className="px-6 py-4">Product</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Price</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 text-sm font-medium">
              {filteredProducts.map((product) => (
                <tr key={product.id} className="hover:bg-zinc-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-lg bg-zinc-100 overflow-hidden flex-shrink-0">
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="font-bold text-zinc-900 line-clamp-1">{product.name}</p>
                        <p className="text-xs text-zinc-500 font-normal">ID: {product.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="bg-zinc-100 text-zinc-600 px-2.5 py-1 rounded text-xs font-bold uppercase tracking-widest">{product.category}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-bold text-zinc-900">${product.discountPrice || product.price}</span>
                      {product.discountPrice && <span className="text-xs text-zinc-400 line-through">${product.price}</span>}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-green-100 text-green-800">
                      In Stock
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end space-x-3">
                      <button className="text-blue-600 hover:text-blue-800 transition-colors" title="Edit">
                        <Edit2 size={16} />
                      </button>
                      <button className="text-red-600 hover:text-red-800 transition-colors" title="Delete">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {filteredProducts.length === 0 && (
            <div className="p-8 text-center text-zinc-500 font-medium">
              No products found matching "{searchTerm}"
            </div>
          )}
        </div>
        
        {/* Pagination placeholder */}
        <div className="p-4 border-t border-zinc-100 flex items-center justify-between text-xs font-medium text-zinc-500">
           <p>Showing 1 to {filteredProducts.length} of {ASKAR_PRODUCTS.length} results</p>
           <div className="flex space-x-1">
             <button className="px-3 py-1 border border-zinc-200 rounded hover:bg-zinc-50 disabled:opacity-50" disabled>Prev</button>
             <button className="px-3 py-1 border border-zinc-200 rounded hover:bg-zinc-50 disabled:opacity-50" disabled>Next</button>
           </div>
        </div>
      </div>
    </div>
  );
}
