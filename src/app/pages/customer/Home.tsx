import { Link } from "react-router";
import { motion } from "motion/react";
import { ASKAR_PRODUCTS } from "../../data";
import { ArrowRight } from "lucide-react";
import heroVideo from "../../../imports/background4.mp4";

export default function Home() {
  const newArrivals = ASKAR_PRODUCTS.filter(p => p.isNew).slice(0, 4);

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative h-screen w-full bg-black overflow-hidden">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="absolute inset-0 w-full h-full object-cover scale-105"
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
        
        {/* Dark overlay: 60% opacity black to improve text readability */}
        <div className="absolute inset-0 bg-black/60" />
        
        {/* Content */}
        <div className="relative h-full flex flex-col justify-center items-start text-left px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-3xl"
          >
            <h1 className="text-6xl sm:text-7xl lg:text-8xl xl:text-9xl font-black text-white uppercase tracking-tighter leading-[0.9] mb-6">
              Street Is<br />Your Runway
            </h1>
            <p className="text-zinc-300 text-lg md:text-xl lg:text-2xl mb-10 font-light tracking-wide max-w-xl">
              Premium streetwear for the bold generation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/shop" className="bg-rose-600 text-white rounded-full px-10 py-4 uppercase tracking-widest text-sm font-bold hover:bg-rose-700 hover:shadow-[0_8px_20px_rgba(225,29,72,0.3)] transition-all duration-300 flex items-center justify-center text-center">
                Shop Now
              </Link>
              <Link to="/new-arrivals" className="bg-transparent border border-white text-white rounded-full px-10 py-4 uppercase tracking-widest text-sm font-bold hover:bg-white hover:text-black transition-all duration-300 flex items-center justify-center text-center">
                Explore Collection
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black uppercase tracking-widest mb-4">Shop by Category</h2>
            <div className="w-16 h-1 bg-rose-600 mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Menswear", image: "https://images.unsplash.com/photo-1583489726071-cb5efa7def23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZW4lMjBzdHJlZXR3ZWFyJTIwZmFzaGlvbiUyMGNsZWFufGVufDF8fHx8MTc3NjgyMDQ1M3ww&ixlib=rb-4.1.0&q=80&w=1080" },
              { name: "Womenswear", image: "https://images.unsplash.com/photo-1768289222307-b60cce5fc4e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwd29tZW4lMjBjbG90aGluZyUyMGdvbGR8ZW58MXx8fHwxNzc2ODIwNDUzfDA&ixlib=rb-4.1.0&q=80&w=1080" },
              { name: "Accessories", image: "https://images.unsplash.com/photo-1776224264887-ab4bbb2e1c05?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3YXRjaCUyMGFjY2Vzc29yaWVzfGVufDF8fHx8MTc3NjczODAwNnww&ixlib=rb-4.1.0&q=80&w=1080" },
            ].map((cat) => (
              <Link to={`/shop?category=${cat.name}`} key={cat.name} className="group relative h-[500px] overflow-hidden bg-zinc-100 block rounded-2xl">
                <img 
                  src={cat.image} 
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
                <div className="absolute inset-0 flex flex-col justify-end p-8">
                  <h3 className="text-3xl font-black text-white uppercase tracking-wider mb-2">{cat.name}</h3>
                  <span className="text-rose-500 text-sm uppercase tracking-[0.2em] font-bold group-hover:translate-x-2 transition-transform duration-300 flex items-center opacity-0 group-hover:opacity-100">
                    Discover <ArrowRight size={14} className="ml-2" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-zinc-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-3xl md:text-4xl font-black uppercase tracking-widest mb-4">New Arrivals</h2>
              <div className="w-16 h-1 bg-rose-600"></div>
            </div>
            <Link to="/new-arrivals" className="hidden sm:flex text-sm font-bold uppercase tracking-widest text-zinc-900 hover:text-rose-600 transition-colors items-center">
              View All <ArrowRight size={16} className="ml-2" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {newArrivals.map((product) => (
              <Link to={`/product/${product.id}`} key={product.id} className="group flex flex-col cursor-pointer">
                <div className="relative aspect-[3/4] mb-4 overflow-hidden bg-zinc-200 rounded-xl">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {product.isNew && (
                    <div className="absolute top-4 left-4 bg-rose-600 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full">
                      New
                    </div>
                  )}
                  {product.discountPrice && (
                    <div className="absolute top-4 right-4 bg-black text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full">
                      Sale
                    </div>
                  )}
                </div>
                <div className="flex flex-col flex-1">
                  <p className="text-xs text-zinc-500 uppercase tracking-wider mb-2 font-medium">{product.category}</p>
                  <h3 className="text-sm font-bold uppercase tracking-wide text-zinc-900 mb-2 line-clamp-2 leading-snug group-hover:text-rose-600 transition-colors">{product.name}</h3>
                  <div className="mt-auto flex items-center space-x-3">
                    {product.discountPrice ? (
                      <>
                        <span className="text-rose-600 font-bold">${product.discountPrice}</span>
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
          
          <div className="mt-12 text-center sm:hidden">
             <Link to="/new-arrivals" className="inline-block border border-black rounded-full px-8 py-3 text-xs font-bold uppercase tracking-widest text-black hover:bg-black hover:text-white transition-colors">
              View All Arrivals
            </Link>
          </div>
        </div>
      </section>
      
      {/* Promo Banner */}
      <section className="py-24 bg-black text-white border-y border-zinc-800">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-6 text-white">
              The Askar Standard
            </h2>
            <p className="max-w-2xl mx-auto text-zinc-400 text-lg mb-10 leading-relaxed font-light">
              We believe in quality without compromise. Every piece is crafted with meticulous attention to detail, using only the finest materials sourced globally. Join the exclusive circle.
            </p>
            <Link to="/about" className="inline-block bg-white text-black rounded-full px-12 py-4 text-sm font-black uppercase tracking-[0.2em] hover:bg-rose-600 hover:text-white transition-colors duration-300">
              Read Our Story
            </Link>
         </div>
      </section>
    </div>
  );
}
