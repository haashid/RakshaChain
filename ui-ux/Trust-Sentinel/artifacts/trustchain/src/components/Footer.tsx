import { Shield } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#003F7A] text-white pt-16 pb-8 border-t border-[#FFD662]/10">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-[#FFD662]/10 pb-12 mb-8">
          
          <div className="md:col-span-2">
            <a href="#" className="flex items-center gap-2.5 font-serif font-bold text-[22px] text-[#FFD662] tracking-tight mb-4">
              <img
                src="/logo.png"
                alt="RakshaChain logo"
                className="w-[36px] h-[36px] object-contain shrink-0 drop-shadow-[0_0_8px_rgba(255,214,98,0.4)]"
              />
              RakshaChain Sentinel
            </a>
            <p className="text-[13px] text-white/50 leading-[1.7] max-w-[300px]">
              Cryptographic trust for public funds. Detect fraud in real-time and ensure institutional transparency at scale.
            </p>
          </div>

          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[1.5px] text-[#FFD662] mb-5">Product</h4>
            <ul className="flex flex-col gap-3 text-[13px] text-white/50">
              <li><a href="#dashboard" className="hover:text-[#FFD662] transition-colors">Live Dashboard</a></li>
              <li><a href="#simulator" className="hover:text-[#FFD662] transition-colors">Attack Simulator</a></li>
              <li><a href="#features" className="hover:text-[#FFD662] transition-colors">Features</a></li>
              <li><a href="#impact" className="hover:text-[#FFD662] transition-colors">Impact Data</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[1.5px] text-[#FFD662] mb-5">Resources</h4>
            <ul className="flex flex-col gap-3 text-[13px] text-white/50">
              <li><a href="#" className="hover:text-[#FFD662] transition-colors">Documentation</a></li>
              <li><a href="#problem" className="hover:text-[#FFD662] transition-colors">Transparency Report</a></li>
              <li><a href="#" className="hover:text-[#FFD662] transition-colors">API Reference</a></li>
              <li><a href="#" className="hover:text-[#FFD662] transition-colors">Contact Support</a></li>
            </ul>
          </div>
          
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-[12px] text-white/30">
            &copy; {new Date().getFullYear()} RakshaChain Sentinel. All rights reserved.
          </div>
          <div className="text-[12px] text-white/30 font-mono">
            Network: POLYGON-TESTNET
          </div>
        </div>
      </div>
    </footer>
  );
}
