import { useState } from "react";
import { Link } from "react-router";
import { Filter, ChevronDown, Check } from "lucide-react";
import { ASKAR_PRODUCTS } from "../../data";

export default function Shop() {
  const [activeCategory, setActiveCategory] = useState("All");
  
  const categories = ["All", "Men", "Women", "Accessories", "Unisex"];
  const sortOptions = ["Newest", "Price: Low to High", "Price: High to Low", "Popular"];

  const filteredProducts = activeCategory === "All" 
    ? ASKAR_PRODUCTS 
    : ASKAR_PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-zinc-200 pb-8">
        <div>
          <h1 className="text-4xl font-black uppercase tracking-widest mb-2">Shop Collection</h1>
          <p className="text-zinc-500 text-sm font-medium">Showing {filteredProducts.length} Results</p>
        </div>
        
        <div className="flex items-center space-x-4 mt-6 md:mt-0">
          <div className="relative group">
            <button className="flex items-center space-x-2 text-sm font-bold uppercase tracking-wider text-zinc-900 border border-zinc-200 px-4 py-2 hover:border-amber-500 transition-colors">
              <span>Sort By: Newest</span>
              <ChevronDown size={16} />
            </button>
            <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-zinc-100 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
              {sortOptions.map(opt => (
                <button key={opt} className="block w-full text-left px-4 py-3 text-sm hover:bg-zinc-50 hover:text-amber-500 font-medium text-zinc-700">
                  {opt}
                </button>
              ))}
            </div>
          </div>
          <button className="md:hidden flex items-center space-x-2 text-sm font-bold uppercase tracking-wider text-zinc-900 border border-zinc-200 px-4 py-2 hover:border-amber-500 transition-colors">
            <Filter size={16} />
            <span>Filters</span>
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-12">
        {/* Sidebar */}
        <aside className="w-full md:w-64 flex-shrink-0 hidden md:block">
          <div className="sticky top-28">
            <div className="mb-10">
              <h3 className="text-sm font-black uppercase tracking-widest mb-6 border-b border-zinc-200 pb-2">Categories</h3>
              <ul className="space-y-4">
                {categories.map(cat => (
                  <li key={cat}>
                    <button 
                      onClick={() => setActiveCategory(cat)}
                      className={`text-sm font-medium uppercase tracking-wider flex items-center transition-colors ${activeCategory === cat ? 'text-amber-500' : 'text-zinc-500 hover:text-zinc-900'}`}
                    >
                      {activeCategory === cat && <Check size={14} className="mr-2" />}
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-10">
              <h3 className="text-sm font-black uppercase tracking-widest mb-6 border-b border-zinc-200 pb-2">Price Range</h3>
              <div className="space-y-4">
                {["Under $500", "$500 - $1000", "Over $1000"].map(range => (
                  <label key={range} className="flex items-center space-x-3 cursor-pointer group">
                    <div className="w-4 h-4 border border-zinc-300 group-hover:border-amber-500 flex items-center justify-center">
                    </div>
                    <span className="text-sm text-zinc-600 group-hover:text-zinc-900">{range}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="mb-10">
              <h3 className="text-sm font-black uppercase tracking-widest mb-6 border-b border-zinc-200 pb-2">Size</h3>
              <div className="grid grid-cols-4 gap-2">
                {["XS", "S", "M", "L", "XL", "XXL"].map(size => (
                  <button key={size} className="border border-zinc-200 py-2 text-xs font-bold hover:border-amber-500 hover:text-amber-500 transition-colors">
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {filteredProducts.map((product) => (
              <Link to={`/product/${product.id}`} key={product.id} className="group flex flex-col cursor-pointer">
                <div className="relative aspect-[3/4] mb-4 overflow-hidden bg-zinc-100">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {product.isNew && (
                    <div className="absolute top-4 left-4 bg-amber-500 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1">
                      New
                    </div>
                  )}
                  {product.discountPrice && (
                    <div className="absolute top-4 right-4 bg-black text-white text-[10px] font-black uppercase tracking-widest px-3 py-1">
                      Sale
                    </div>
                  )}
                  
                  {/* Hover Quick Add */}
                  <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <button className="w-full bg-white text-black py-3 text-xs font-black uppercase tracking-widest hover:bg-amber-500 hover:text-white transition-colors">
                      Quick View
                    </button>
                  </div>
                </div>
                <div className="flex flex-col flex-1 text-center">
                  <p className="text-[10px] text-zinc-500 uppercase tracking-[0.2em] mb-2 font-medium">{product.category}</p>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-900 mb-2 line-clamp-1 group-hover:text-amber-600 transition-colors">{product.name}</h3>
                  <div className="mt-auto flex justify-center items-center space-x-3">
                    {product.discountPrice ? (
                      <>
                        <span className="text-amber-600 font-bold">${product.discountPrice}</span>
                        <span className="text-zinc-400 line-through text-sm">${product.price}</span>
                      </>
                    ) : (
                      <span className="text-zinc-900 font-bold">${product.price}</span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
