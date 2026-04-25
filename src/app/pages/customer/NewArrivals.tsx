import { Link } from "react-router";
import { ASKAR_PRODUCTS } from "../../data";

export default function NewArrivals() {
  const newProducts = ASKAR_PRODUCTS.filter(p => p.isNew);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex justify-between items-end mb-12 border-b border-zinc-200 pb-8">
        <div>
          <h1 className="text-4xl font-black uppercase tracking-widest mb-2">New Arrivals</h1>
          <p className="text-zinc-500 text-sm font-medium">The latest additions to our collection.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {newProducts.map((product) => (
          <Link to={`/product/${product.id}`} key={product.id} className="group flex flex-col cursor-pointer">
            <div className="relative aspect-[3/4] mb-4 overflow-hidden bg-zinc-100">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute top-4 left-4 bg-amber-500 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1">
                New
              </div>
            </div>
            <div className="flex flex-col flex-1 text-center">
              <p className="text-[10px] text-zinc-500 uppercase tracking-[0.2em] mb-2 font-medium">{product.category}</p>
              <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-900 mb-2 line-clamp-1 group-hover:text-amber-600 transition-colors">{product.name}</h3>
              <div className="mt-auto flex justify-center items-center space-x-3">
                <span className="text-zinc-900 font-bold">${product.price}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
