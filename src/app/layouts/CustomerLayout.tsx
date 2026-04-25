import { Outlet, Link, useLocation } from "react-router";
import { ShoppingBag, Search, Menu, X, User } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function CustomerLayout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    // Set initial state
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "New Arrivals", path: "/new-arrivals" },
    { name: "Offers", path: "/offers" },
    { name: "Contact", path: "/contact" },
  ];

  // Dynamic styles based on route and scroll position
  const isTransparent = isHome && !scrolled;
  const navBg = isTransparent ? "bg-transparent" : "bg-white/95 backdrop-blur-md border-b border-zinc-100 shadow-sm";
  const textColor = isTransparent ? "text-white" : "text-zinc-900";
  const linkColor = isTransparent ? "text-zinc-200 hover:text-white" : "text-zinc-500 hover:text-rose-600";
  const activeLinkColor = isTransparent ? "text-white font-bold" : "text-rose-600 font-bold";

  return (
    <div className="min-h-screen bg-white text-zinc-900 font-sans selection:bg-rose-500 selection:text-white flex flex-col">
      {/* Top Banner - hidden on home page to allow full-screen hero visibility */}
      {!isHome && (
        <div className="bg-black text-white text-xs text-center py-2 uppercase tracking-widest font-medium">
          Free worldwide shipping on orders over $500
        </div>
      )}

      {/* Navbar */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${navBg} ${isHome && !scrolled ? 'py-4' : 'py-0'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Mobile Menu Button */}
            <div className="flex items-center md:hidden">
              <button 
                onClick={() => setIsMobileMenuOpen(true)}
                className={`${textColor} p-2 transition-colors`}
              >
                <Menu size={24} />
              </button>
            </div>

            {/* Logo */}
            <div className="flex-shrink-0 flex items-center justify-center flex-1 md:flex-none">
              <Link to="/" className={`text-3xl font-black tracking-[0.2em] uppercase ${textColor} transition-colors`}>
                ASKAR
              </Link>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex md:space-x-8 lg:space-x-12">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm uppercase tracking-wider transition-colors ${
                    location.pathname === link.path ? activeLinkColor : linkColor
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Icons */}
            <div className={`flex items-center space-x-4 md:space-x-6 ${textColor} transition-colors`}>
              <button className="hover:text-rose-500 transition-colors hidden sm:block">
                <Search size={20} />
              </button>
              <Link to="/admin/login" className="hover:text-rose-500 transition-colors hidden sm:block">
                <User size={20} />
              </Link>
              <button className="hover:text-rose-500 transition-colors relative">
                <ShoppingBag size={20} />
                <span className="absolute -top-1 -right-2 bg-rose-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full shadow-sm">
                  2
                </span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 z-50 md:hidden backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed inset-y-0 left-0 w-4/5 max-w-sm bg-white z-50 p-6 shadow-2xl flex flex-col md:hidden"
            >
              <div className="flex justify-between items-center mb-12">
                <span className="text-2xl font-black tracking-[0.2em] uppercase text-zinc-900">ASKAR</span>
                <button onClick={() => setIsMobileMenuOpen(false)} className="text-zinc-500 hover:text-rose-600 transition-colors">
                  <X size={24} />
                </button>
              </div>
              <div className="flex flex-col space-y-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`text-lg uppercase tracking-wider font-bold transition-colors ${
                      location.pathname === link.path ? 'text-rose-600' : 'text-zinc-900 hover:text-rose-600'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
              <div className="mt-auto border-t border-zinc-100 pt-6">
                 <Link to="/admin/login" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center space-x-3 text-zinc-600 hover:text-rose-600 transition-colors uppercase text-sm tracking-wider font-bold">
                    <User size={18} />
                    <span>Admin Login</span>
                 </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-grow relative">
        {/* Add spacer for pages other than Home since navbar is fixed */}
        {!isHome && <div className="h-20 w-full"></div>}
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-black text-white pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-1">
              <h3 className="text-2xl font-black tracking-[0.2em] uppercase mb-6 text-white">ASKAR</h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                Redefining modern luxury with impeccable craftsmanship and timeless design. Experience the pinnacle of elegance.
              </p>
            </div>
            
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider mb-6 text-white">Shop</h4>
              <ul className="space-y-4 text-sm text-zinc-400">
                <li><Link to="/shop" className="hover:text-rose-500 transition-colors">All Products</Link></li>
                <li><Link to="/new-arrivals" className="hover:text-rose-500 transition-colors">New Arrivals</Link></li>
                <li><Link to="/offers" className="hover:text-rose-500 transition-colors">Offers</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider mb-6 text-white">Support</h4>
              <ul className="space-y-4 text-sm text-zinc-400">
                <li><Link to="/contact" className="hover:text-rose-500 transition-colors">Contact Us</Link></li>
                <li><a href="#" className="hover:text-rose-500 transition-colors">Shipping & Returns</a></li>
                <li><a href="#" className="hover:text-rose-500 transition-colors">Size Guide</a></li>
                <li><a href="#" className="hover:text-rose-500 transition-colors">FAQ</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider mb-6 text-white">Newsletter</h4>
              <p className="text-zinc-400 text-sm mb-4">Subscribe to receive updates, access to exclusive deals, and more.</p>
              <div className="flex border-b border-zinc-700 pb-2 focus-within:border-rose-500 transition-colors">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="bg-transparent border-none outline-none text-sm w-full text-white placeholder-zinc-500 focus:ring-0 px-0"
                />
                <button className="text-sm uppercase tracking-wider font-bold hover:text-rose-500 transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
          
          <div className="border-t border-zinc-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-zinc-500 uppercase tracking-wider">
            <p>&copy; 2026 ASKAR OFFICIAL. All Rights Reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Instagram</a>
              <a href="#" className="hover:text-white transition-colors">Facebook</a>
              <a href="#" className="hover:text-white transition-colors">Twitter</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
