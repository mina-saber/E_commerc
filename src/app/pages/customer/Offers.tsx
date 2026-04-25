import { Link } from "react-router";
import { ASKAR_PRODUCTS } from "../../data";

export default function Offers() {
  const discountProducts = ASKAR_PRODUCTS.filter(p => p.discountPrice !== null);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-black uppercase tracking-widest mb-4 text-red-600">Special Offers</h1>
        <div className="w-16 h-1 bg-red-600 mx-auto mb-6"></div>
        <p className="text-zinc-500 max-w-2xl mx-auto font-medium">
          Discover exclusive discounts on premium pieces. Limited time only.
        </p>
      </div>

      {discountProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {discountProducts.map((product) => (
            <Link to={`/product/${product.id}`} key={product.id} className="group flex flex-col">
              <div className="relative aspect-[3/4] mb-4 bg-zinc-100 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 right-4 bg-red-600 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1">
                  Sale -{Math.round(((product.price - product.discountPrice!) / product.price) * 100)}%
                </div>
              </div>
              <div className="text-center">
                <p className="text-[10px] text-zinc-500 uppercase tracking-[0.2em] mb-2 font-medium">{product.category}</p>
                <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-900 mb-2 line-clamp-1 group-hover:text-red-600 transition-colors">{product.name}</h3>
                <div className="flex justify-center items-center space-x-3">
                  <span className="text-red-600 font-black">${product.discountPrice}</span>
                  <span className="text-zinc-400 line-through text-sm font-bold">${product.price}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-24 bg-zinc-50">
          <p className="text-xl font-bold text-zinc-500 uppercase tracking-widest mb-6">No active offers at the moment.</p>
          <Link to="/shop" className="inline-block bg-black text-white px-8 py-4 text-xs font-black uppercase tracking-[0.2em] hover:bg-amber-500 transition-colors">
            Continue Shopping
          </Link>
        </div>
      )}
    </div>
  );
}
