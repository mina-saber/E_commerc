import { Link, useNavigate } from "react-router";
import { Lock, User } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/admin");
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 selection:bg-amber-500 selection:text-white">
      <div className="w-full max-w-md bg-white p-8 md:p-12 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-amber-400 to-amber-600"></div>
        
        <div className="text-center mb-10">
          <h1 className="text-4xl font-black uppercase tracking-[0.2em] mb-2 text-black">ASKAR</h1>
          <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest">Admin Portal</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-900 mb-2">Email / Username</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-zinc-400">
                <User size={16} />
              </div>
              <input 
                type="text" 
                defaultValue="admin@askar.com"
                className="w-full border-2 border-zinc-200 bg-zinc-50 pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-amber-500 focus:bg-white transition-colors" 
                placeholder="Enter admin email" 
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-900">Password</label>
              <a href="#" className="text-[10px] font-bold text-amber-600 hover:text-amber-500 transition-colors">Forgot?</a>
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-zinc-400">
                <Lock size={16} />
              </div>
              <input 
                type="password" 
                defaultValue="password123"
                className="w-full border-2 border-zinc-200 bg-zinc-50 pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-amber-500 focus:bg-white transition-colors" 
                placeholder="••••••••" 
              />
            </div>
          </div>

          <button type="submit" className="w-full bg-black text-white py-4 text-xs font-black uppercase tracking-[0.2em] hover:bg-amber-500 transition-colors duration-300 shadow-[0_10px_20px_rgba(0,0,0,0.1)] hover:shadow-[0_10px_20px_rgba(212,175,55,0.3)]">
            Secure Login
          </button>
        </form>

        <div className="mt-8 pt-8 border-t border-zinc-100 text-center">
          <Link to="/" className="text-xs font-bold uppercase tracking-widest text-zinc-500 hover:text-black transition-colors">
            &larr; Return to Store
          </Link>
        </div>
      </div>
    </div>
  );
}
