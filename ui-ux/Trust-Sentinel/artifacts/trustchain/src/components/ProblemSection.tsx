import { motion } from "framer-motion";
import { AlertOctagon } from "lucide-react";

export default function ProblemSection() {
  return (
    <section id="problem" className="bg-[#003F7A] py-24 md:py-32 relative overflow-hidden">
      <div 
        className="absolute inset-0 pointer-events-none opacity-20" 
        style={{
          backgroundImage: "radial-gradient(circle, rgba(255,214,98,0.5) 1px, transparent 1px)",
          backgroundSize: "34px 34px"
        }}
      />
      
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Text */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 bg-[#FFD662]/15 border border-[#FFD662]/30 rounded-full px-4 py-1.5 mb-8">
              <AlertOctagon className="w-3.5 h-3.5 text-[#FFD662]" />
              <span className="text-[11px] font-bold tracking-[1.5px] uppercase text-[#FFD662]">India's ₹169.75 Cr Problem</span>
            </div>
            <h2 className="font-serif text-4xl md:text-[64px] font-black leading-[1.0] tracking-[-2px] text-white mb-6">
              Public funds<br />are being<br />
              <em className="text-[#FFD662] not-italic">silently stolen.</em>
            </h2>
            <p className="text-[17px] text-white/55 font-light leading-[1.8] mb-10 max-w-[480px]">
              India ranks 96th out of 180 nations in Transparency International's 2024 Corruption Perceptions Index. Procurement fraud is up 21% year-on-year. Only 12.3% of misappropriated MGNREGA funds are ever recovered. We built RakshaChain Sentinel to end this.
            </p>
          </motion.div>

          {/* Right Metrics Grid */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex flex-col gap-4"
          >
            {/* Metric 1 */}
            <div className="bg-white/5 border border-[#FFD662]/20 rounded-[18px] p-6">
              <div className="flex justify-between items-start mb-2">
                <div className="font-serif text-[32px] font-black text-[#FFD662] tracking-[-1px] leading-none">
                  96<span className="text-lg opacity-70">/180</span>
                </div>
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#D93025]/25 text-[#FCA5A5]">↓ From 93rd</span>
              </div>
              <div className="text-[13px] text-white/55 leading-[1.5] mb-3">
                India's rank in Transparency International's 2024 Corruption Perceptions Index. Score: 38/100.
              </div>
              <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-[#FFD662] w-[38%]" />
              </div>
            </div>

            {/* Metric 2 */}
            <div className="bg-white/5 border border-[#FFD662]/20 rounded-[18px] p-6">
              <div className="flex justify-between items-start mb-2">
                <div className="font-serif text-[32px] font-black text-[#FFD662] tracking-[-1px] leading-none">
                  59%
                </div>
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#D93025]/25 text-[#FCA5A5]">+18% vs global</span>
              </div>
              <div className="text-[13px] text-white/55 leading-[1.5] mb-3">
                Of Indian organisations faced financial or economic fraud in the past 24 months. (PwC, 2024)
              </div>
              <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-[#FFD662] w-[59%]" />
              </div>
            </div>

            {/* Metric 3 */}
            <div className="bg-white/5 border border-[#FFD662]/20 rounded-[18px] p-6">
              <div className="flex justify-between items-start mb-2">
                <div className="font-serif text-[32px] font-black text-[#FFD662] tracking-[-1px] leading-none">
                  ₹169.75 Cr
                </div>
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#D93025]/25 text-[#FCA5A5]">12.3% recovered</span>
              </div>
              <div className="text-[13px] text-white/55 leading-[1.5] mb-3">
                Total MGNREGA fund misappropriation across India in 2023-24. 66% of cases unresolved.
              </div>
              <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-[#D93025] w-[12%]" />
              </div>
            </div>

            {/* Metric 4 */}
            <div className="bg-white/5 border border-[#FFD662]/20 rounded-[18px] p-6">
              <div className="flex justify-between items-start mb-2">
                <div className="font-serif text-[32px] font-black text-[#FFD662] tracking-[-1px] leading-none">
                  50%
                </div>
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#D93025]/25 text-[#FCA5A5]">Procurement fraud ↑21%</span>
              </div>
              <div className="text-[13px] text-white/55 leading-[1.5] mb-3">
                Of organisations identify procurement fraud as the biggest economic crime type in 2024.
              </div>
              <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-[#FFD662] w-[50%]" />
              </div>
            </div>
            
          </motion.div>
        </div>
      </div>
    </section>
  );
}
