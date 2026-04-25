import { useParams, Link } from "react-router";
import { useState } from "react";
import { Star, ChevronRight, Heart, Share2, Ruler, MessageCircle, PhoneCall, Check } from "lucide-react";
import { ASKAR_PRODUCTS } from "../../data";

export default function ProductDetail() {
  const { id } = useParams();
  const product = ASKAR_PRODUCTS.find(p => p.id === id) || ASKAR_PRODUCTS[0];
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [activeImage, setActiveImage] = useState(product.images[0]);

  const similarProducts = ASKAR_PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumbs */}
      <nav className="flex items-center space-x-2 text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-12">
        <Link to="/" className="hover:text-amber-500 transition-colors">Home</Link>
        <ChevronRight size={12} />
        <Link to="/shop" className="hover:text-amber-500 transition-colors">Shop</Link>
        <ChevronRight size={12} />
        <span className="text-zinc-900">{product.name}</span>
      </nav>

      {/* Main Product Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
        {/* Images */}
        <div className="flex flex-col md:flex-row-reverse gap-4">
          <div className="flex-1 bg-zinc-100 relative overflow-hidden aspect-[3/4] md:aspect-auto">
             <img 
               src={activeImage} 
               alt={product.name}
               className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
             />
             {product.isNew && (
                <div className="absolute top-4 left-4 bg-amber-500 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 z-10">
                  New
                </div>
              )}
          </div>
          <div className="flex md:flex-col gap-4 overflow-x-auto md:w-24 flex-shrink-0">
            {product.images.map((img, idx) => (
              <button 
                key={idx}
                onClick={() => setActiveImage(img)}
                className={`w-20 md:w-full aspect-[3/4] flex-shrink-0 border-2 transition-all ${activeImage === img ? 'border-amber-500' : 'border-transparent hover:border-zinc-300'}`}
              >
                <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-[10px] text-zinc-500 uppercase tracking-[0.3em] font-bold mb-3">{product.category}</p>
              <h1 className="text-3xl md:text-4xl font-black uppercase tracking-wider text-zinc-900 mb-4 leading-tight">{product.name}</h1>
            </div>
            <button className="text-zinc-400 hover:text-red-500 transition-colors">
              <Heart size={24} />
            </button>
          </div>
          
          <div className="flex items-center space-x-4 mb-8 pb-8 border-b border-zinc-200">
             {product.discountPrice ? (
               <>
                 <span className="text-3xl font-black text-amber-600">${product.discountPrice}</span>
                 <span className="text-xl font-bold text-zinc-400 line-through">${product.price}</span>
                 <span className="bg-red-50 text-red-600 px-3 py-1 text-xs font-black uppercase tracking-widest ml-4">Sale</span>
               </>
             ) : (
               <span className="text-3xl font-black text-zinc-900">${product.price}</span>
             )}
          </div>

          <p className="text-zinc-600 text-sm leading-relaxed mb-10 font-medium">
            {product.description}
          </p>

          {/* Color Selection */}
          <div className="mb-8">
            <h3 className="text-xs font-black uppercase tracking-widest text-zinc-900 mb-4">Color</h3>
            <div className="flex space-x-4">
              {product.colors.map(color => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${selectedColor === color ? 'border-amber-500 ring-2 ring-amber-500/20' : 'border-transparent ring-1 ring-zinc-200 hover:ring-zinc-400'}`}
                  style={{ backgroundColor: color }}
                >
                   {selectedColor === color && (
                     <Check size={16} className={['#FFFFFF', '#E5E4E2', '#Silver'].includes(color) ? 'text-black' : 'text-white'} />
                   )}
                </button>
              ))}
            </div>
          </div>

          {/* Size Selection */}
          <div className="mb-12">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xs font-black uppercase tracking-widest text-zinc-900">Size</h3>
              <button className="flex items-center text-[10px] font-bold uppercase tracking-widest text-zinc-500 hover:text-amber-500 transition-colors">
                <Ruler size={14} className="mr-2" /> Size Guide
              </button>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {product.sizes.map(size => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`py-3 text-xs font-black uppercase tracking-widest border transition-all ${
                    selectedSize === size 
                      ? 'border-amber-500 bg-amber-50 text-amber-600' 
                      : 'border-zinc-200 text-zinc-900 hover:border-zinc-900 hover:bg-zinc-50'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col space-y-4 mb-10">
            <button className="w-full bg-black text-white py-4 text-sm font-black uppercase tracking-[0.2em] hover:bg-amber-500 transition-colors duration-300">
              Add to Bag
            </button>
            <div className="grid grid-cols-2 gap-4">
              <button className="w-full bg-[#25D366] text-white py-4 text-xs font-black uppercase tracking-widest hover:bg-[#1DA851] transition-colors duration-300 flex items-center justify-center">
                <MessageCircle size={16} className="mr-2" /> Order via WhatsApp
              </button>
              <button className="w-full border-2 border-black text-black py-4 text-xs font-black uppercase tracking-widest hover:bg-zinc-100 transition-colors duration-300 flex items-center justify-center">
                <PhoneCall size={16} className="mr-2" /> Call Now
              </button>
            </div>
          </div>

          {/* Additional Info */}
          <div className="border-t border-zinc-200 pt-8">
            <div className="flex items-center space-x-6 text-xs font-bold uppercase tracking-widest text-zinc-500">
               <button className="flex items-center hover:text-amber-500 transition-colors">
                 <Heart size={16} className="mr-2" /> Add to Wishlist
               </button>
               <button className="flex items-center hover:text-amber-500 transition-colors">
                 <Share2 size={16} className="mr-2" /> Share
               </button>
            </div>
          </div>
        </div>
      </div>

      {/* Similar Products */}
      {similarProducts.length > 0 && (
        <section className="pt-24 border-t border-zinc-200">
           <h2 className="text-3xl font-black uppercase tracking-widest text-center mb-16">You May Also Like</h2>
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {similarProducts.map((p) => (
                <Link to={`/product/${p.id}`} key={p.id} className="group flex flex-col">
                  <div className="relative aspect-[3/4] mb-4 bg-zinc-100 overflow-hidden">
                     <img src={p.image} alt={p.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="text-center">
                    <h3 className="text-sm font-bold uppercase tracking-wide text-zinc-900 mb-2 line-clamp-1 group-hover:text-amber-600 transition-colors">{p.name}</h3>
                    <p className="text-zinc-900 font-bold">${p.price}</p>
                  </div>
                </Link>
              ))}
           </div>
        </section>
      )}
    </div>
  );
}
