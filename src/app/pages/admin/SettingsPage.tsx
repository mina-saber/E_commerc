import { Save, UploadCloud, Globe, Lock, Bell } from "lucide-react";
import { useState } from "react";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("General");
  const tabs = ["General", "Appearance", "Contact Info", "Security"];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-2xl font-black uppercase tracking-wider text-zinc-900 mb-2">Website Settings</h1>
          <p className="text-sm font-medium text-zinc-500">Configure your store's global preferences.</p>
        </div>
        <button className="bg-amber-500 text-black px-6 py-3 rounded-lg text-xs font-black uppercase tracking-widest hover:bg-amber-600 transition-colors flex items-center space-x-2">
          <Save size={16} />
          <span>Save Changes</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Nav */}
        <div className="bg-white rounded-xl shadow-sm border border-zinc-100 p-4 lg:h-fit">
          <nav className="flex flex-row lg:flex-col gap-2 overflow-x-auto no-scrollbar">
             {tabs.map(tab => (
               <button 
                 key={tab}
                 onClick={() => setActiveTab(tab)}
                 className={`flex-1 lg:flex-none text-left px-4 py-3 rounded-lg text-xs font-black uppercase tracking-widest whitespace-nowrap transition-colors ${
                   activeTab === tab ? 'bg-amber-50 text-amber-600' : 'text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900'
                 }`}
               >
                 {tab}
               </button>
             ))}
          </nav>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-3 bg-white rounded-xl shadow-sm border border-zinc-100 p-6 sm:p-8">
           {activeTab === "General" && (
             <div className="space-y-8">
                <div>
                  <h3 className="text-sm font-black uppercase tracking-widest text-zinc-900 mb-6 flex items-center"><Globe size={18} className="mr-2 text-zinc-400" /> Store Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-2">Store Name</label>
                      <input type="text" defaultValue="ASKAR OFFICIAL" className="w-full border-2 border-zinc-200 rounded-lg bg-zinc-50 px-4 py-3 text-sm focus:outline-none focus:border-amber-500 focus:bg-white transition-colors" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-2">Currency</label>
                      <select className="w-full border-2 border-zinc-200 rounded-lg bg-zinc-50 px-4 py-3 text-sm focus:outline-none focus:border-amber-500 focus:bg-white transition-colors">
                        <option>USD ($)</option>
                        <option>EUR (€)</option>
                        <option>GBP (£)</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="pt-8 border-t border-zinc-100">
                  <h3 className="text-sm font-black uppercase tracking-widest text-zinc-900 mb-6">Logo & Branding</h3>
                  <div className="flex items-center space-x-6">
                    <div className="w-24 h-24 bg-black flex items-center justify-center border-2 border-dashed border-zinc-300 rounded-lg text-white font-black text-2xl">
                      A
                    </div>
                    <div>
                       <button className="flex items-center space-x-2 bg-zinc-100 text-zinc-900 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-zinc-200 transition-colors mb-2">
                         <UploadCloud size={16} />
                         <span>Upload New Logo</span>
                       </button>
                       <p className="text-[10px] font-medium text-zinc-500">Recommended size: 512x512px. Max 2MB.</p>
                    </div>
                  </div>
                </div>
             </div>
           )}

           {activeTab === "Appearance" && (
             <div className="space-y-8">
               <h3 className="text-sm font-black uppercase tracking-widest text-zinc-900 mb-6">Theme Colors</h3>
               <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                 <div>
                   <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-2">Primary Color</label>
                   <div className="flex items-center space-x-3">
                     <div className="w-8 h-8 rounded border border-zinc-200 bg-black"></div>
                     <span className="text-xs font-bold text-zinc-700">#000000</span>
                   </div>
                 </div>
                 <div>
                   <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-2">Accent Color</label>
                   <div className="flex items-center space-x-3">
                     <div className="w-8 h-8 rounded border border-zinc-200 bg-[#D4AF37]"></div>
                     <span className="text-xs font-bold text-zinc-700">#D4AF37</span>
                   </div>
                 </div>
               </div>
               
               <div className="pt-8 border-t border-zinc-100">
                  <h3 className="text-sm font-black uppercase tracking-widest text-zinc-900 mb-6">Banners</h3>
                  <div className="space-y-4">
                     <div className="border-2 border-dashed border-zinc-300 rounded-xl p-8 flex flex-col items-center justify-center text-center">
                        <UploadCloud size={32} className="text-zinc-400 mb-4" />
                        <p className="text-sm font-bold text-zinc-900 mb-1">Upload Home Page Hero Banner</p>
                        <p className="text-xs text-zinc-500 mb-4">1920x1080px recommended</p>
                        <button className="bg-zinc-100 text-zinc-900 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-zinc-200 transition-colors">
                          Browse Files
                        </button>
                     </div>
                  </div>
               </div>
             </div>
           )}

           {activeTab === "Contact Info" && (
             <div className="space-y-8">
                <h3 className="text-sm font-black uppercase tracking-widest text-zinc-900 mb-6">Store Contact Details</h3>
                <div className="space-y-6">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-2">Support Email</label>
                    <input type="email" defaultValue="support@askar.com" className="w-full border-2 border-zinc-200 rounded-lg bg-zinc-50 px-4 py-3 text-sm focus:outline-none focus:border-amber-500 focus:bg-white transition-colors" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-2">WhatsApp Number (For Orders)</label>
                    <input type="tel" defaultValue="+1 555 987 6543" className="w-full border-2 border-zinc-200 rounded-lg bg-zinc-50 px-4 py-3 text-sm focus:outline-none focus:border-amber-500 focus:bg-white transition-colors" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-2">Physical Address</label>
                    <textarea rows={3} defaultValue="123 Luxury Avenue, Fashion District\nNew York, NY 10012, USA" className="w-full border-2 border-zinc-200 rounded-lg bg-zinc-50 px-4 py-3 text-sm focus:outline-none focus:border-amber-500 focus:bg-white transition-colors resize-none"></textarea>
                  </div>
                </div>
             </div>
           )}

           {activeTab === "Security" && (
             <div className="space-y-8">
                <h3 className="text-sm font-black uppercase tracking-widest text-zinc-900 mb-6 flex items-center"><Lock size={18} className="mr-2 text-zinc-400" /> Admin Security</h3>
                <div className="space-y-6 max-w-md">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-2">Current Password</label>
                    <input type="password" placeholder="Enter current password" className="w-full border-2 border-zinc-200 rounded-lg bg-zinc-50 px-4 py-3 text-sm focus:outline-none focus:border-amber-500 focus:bg-white transition-colors" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-2">New Password</label>
                    <input type="password" placeholder="Enter new password" className="w-full border-2 border-zinc-200 rounded-lg bg-zinc-50 px-4 py-3 text-sm focus:outline-none focus:border-amber-500 focus:bg-white transition-colors" />
                  </div>
                  <button className="bg-black text-white px-6 py-3 rounded-lg text-xs font-black uppercase tracking-widest hover:bg-zinc-800 transition-colors">
                    Update Password
                  </button>
                </div>
             </div>
           )}
        </div>
      </div>
    </div>
  );
}
