import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter } from "lucide-react";

export default function Contact() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-black uppercase tracking-widest mb-4">Contact Us</h1>
        <div className="w-16 h-1 bg-amber-500 mx-auto mb-6"></div>
        <p className="text-zinc-500 max-w-2xl mx-auto font-medium">
          We are here to assist you. Reach out to our customer service team for inquiries about orders, styling advice, or any other questions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Contact Form */}
        <div className="bg-zinc-50 p-8 md:p-12">
          <h2 className="text-2xl font-black uppercase tracking-wider mb-8">Send a Message</h2>
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-zinc-900 mb-2">First Name</label>
                <input type="text" className="w-full border-b-2 border-zinc-300 bg-transparent py-3 focus:outline-none focus:border-amber-500 transition-colors" placeholder="John" />
              </div>
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-zinc-900 mb-2">Last Name</label>
                <input type="text" className="w-full border-b-2 border-zinc-300 bg-transparent py-3 focus:outline-none focus:border-amber-500 transition-colors" placeholder="Doe" />
              </div>
            </div>
            
            <div>
              <label className="block text-xs font-black uppercase tracking-widest text-zinc-900 mb-2">Email Address</label>
              <input type="email" className="w-full border-b-2 border-zinc-300 bg-transparent py-3 focus:outline-none focus:border-amber-500 transition-colors" placeholder="john@example.com" />
            </div>

            <div>
              <label className="block text-xs font-black uppercase tracking-widest text-zinc-900 mb-2">Subject</label>
              <select className="w-full border-b-2 border-zinc-300 bg-transparent py-3 focus:outline-none focus:border-amber-500 transition-colors text-zinc-500">
                <option>General Inquiry</option>
                <option>Order Status</option>
                <option>Returns & Exchanges</option>
                <option>Styling Advice</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-black uppercase tracking-widest text-zinc-900 mb-2">Message</label>
              <textarea rows={4} className="w-full border-b-2 border-zinc-300 bg-transparent py-3 focus:outline-none focus:border-amber-500 transition-colors resize-none" placeholder="How can we help you?"></textarea>
            </div>

            <button type="submit" className="w-full bg-black text-white py-4 text-sm font-black uppercase tracking-[0.2em] hover:bg-amber-500 transition-colors duration-300">
              Submit Inquiry
            </button>
          </form>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col justify-between space-y-12">
           <div>
              <h2 className="text-2xl font-black uppercase tracking-wider mb-8">Store Information</h2>
              
              <div className="space-y-8">
                <div className="flex items-start">
                   <div className="w-12 h-12 bg-black text-amber-500 flex items-center justify-center flex-shrink-0 mr-6">
                      <MapPin size={20} />
                   </div>
                   <div>
                     <h3 className="text-sm font-black uppercase tracking-widest mb-2">Flagship Store</h3>
                     <p className="text-zinc-500 text-sm leading-relaxed font-medium">123 Luxury Avenue, Fashion District<br/>New York, NY 10012, USA</p>
                   </div>
                </div>

                <div className="flex items-start">
                   <div className="w-12 h-12 bg-black text-amber-500 flex items-center justify-center flex-shrink-0 mr-6">
                      <Phone size={20} />
                   </div>
                   <div>
                     <h3 className="text-sm font-black uppercase tracking-widest mb-2">Call & WhatsApp</h3>
                     <p className="text-zinc-500 text-sm leading-relaxed font-medium">+1 (555) 123-4567<br/>+1 (555) 987-6543 (WhatsApp Only)</p>
                   </div>
                </div>

                <div className="flex items-start">
                   <div className="w-12 h-12 bg-black text-amber-500 flex items-center justify-center flex-shrink-0 mr-6">
                      <Clock size={20} />
                   </div>
                   <div>
                     <h3 className="text-sm font-black uppercase tracking-widest mb-2">Opening Hours</h3>
                     <p className="text-zinc-500 text-sm leading-relaxed font-medium">Monday - Saturday: 10:00 AM - 8:00 PM<br/>Sunday: 11:00 AM - 6:00 PM</p>
                   </div>
                </div>
              </div>
           </div>

           <div>
             <h2 className="text-sm font-black uppercase tracking-widest mb-6">Follow Us</h2>
             <div className="flex space-x-4">
               <a href="#" className="w-12 h-12 border-2 border-zinc-200 flex items-center justify-center text-zinc-900 hover:border-amber-500 hover:text-amber-500 transition-colors">
                 <Instagram size={20} />
               </a>
               <a href="#" className="w-12 h-12 border-2 border-zinc-200 flex items-center justify-center text-zinc-900 hover:border-amber-500 hover:text-amber-500 transition-colors">
                 <Facebook size={20} />
               </a>
               <a href="#" className="w-12 h-12 border-2 border-zinc-200 flex items-center justify-center text-zinc-900 hover:border-amber-500 hover:text-amber-500 transition-colors">
                 <Twitter size={20} />
               </a>
             </div>
           </div>
        </div>
      </div>

      {/* Map Placeholder */}
      <div className="mt-24 h-96 bg-zinc-200 relative overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 bg-black/5 flex items-center justify-center mix-blend-multiply pointer-events-none">
           <MapPin size={48} className="text-amber-500 opacity-50" />
        </div>
        <p className="text-zinc-500 font-bold uppercase tracking-widest relative z-10">Interactive Map Component</p>
        <div className="absolute inset-0 bg-cover bg-center opacity-30 grayscale" style={{backgroundImage: "url('https://images.unsplash.com/photo-1524661135-423995f22d0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXB8ZW58MHx8fHwxNzM3NTY3ODkw&ixlib=rb-4.1.0&q=80&w=1080')"}}></div>
      </div>
    </div>
  );
}
