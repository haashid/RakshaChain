import { motion } from "framer-motion";
import { Link, ShieldCheck, Search, Activity } from "lucide-react";

export default function SolutionSection() {
  const points = [
    {
      icon: <Link className="w-5 h-5 text-[#003F7A]" />,
      title: "Smart Contract Escrow",
      desc: "Funds are held in programmable escrow and only released when verified cryptographically-signed milestones are met."
    },
    {
      icon: <Activity className="w-5 h-5 text-[#003F7A]" />,
      title: "AI Anomaly Detection",
      desc: "Real-time flagging of unusual payment velocities, duplicate invoices, or wallets tied to blacklisted entities."
    },
    {
      icon: <Search className="w-5 h-5 text-[#003F7A]" />,
      title: "Public Ledger",
      desc: "Citizens act as auditors. Every rupee is traceable from the central treasury down to the final contractor's wallet."
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-[#003F7A]" />,
      title: "Attack Simulation",
      desc: "Stress-test deployment protocols in a sandboxed environment before committing real public funds."
    }
  ];

  return (
    <section id="solution" className="bg-[#FFF9E0] py-24 md:py-32">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[11px] font-bold tracking-[2px] uppercase text-[#00539C] mb-3.5 block">
              The Architecture of Trust
            </span>
            <h2 className="font-serif text-3xl md:text-[48px] font-extrabold text-[#0A1628] leading-[1.1] tracking-[-1.5px] mb-4">
              Cryptographic certainty,<br />not bureaucratic hope.
            </h2>
            <p className="text-[16px] text-[#5C7099] font-light leading-[1.75] mb-10">
              RakshaChain Sentinel replaces paper trails with cryptographic proofs. By moving public funds to a blockchain-based escrow system, corruption becomes mathematically impossible rather than merely illegal.
            </p>

            <div className="flex flex-col gap-4">
              {points.map((point, i) => (
                <div key={i} className="flex gap-4 items-start p-5 bg-white rounded-[18px] border border-[#00539C]/10 shadow-[0_2px_8px_rgba(0,83,156,0.05)]">
                  <div className="w-10 h-10 rounded-xl bg-[#FFD662] flex items-center justify-center shrink-0">
                    {point.icon}
                  </div>
                  <div>
                    <h4 className="text-[14px] font-bold text-[#0A1628] mb-1">{point.title}</h4>
                    <p className="text-[13px] text-[#5C7099] leading-[1.55]">{point.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-[#00539C] rounded-[26px] p-8 md:p-10 shadow-2xl"
          >
            <h3 className="font-serif text-[22px] font-bold text-[#FFD662] mb-6">
              The India Context
            </h3>
            
            <div className="flex flex-col">
              <div className="flex gap-4 items-start py-4 border-b border-[#FFD662]/10">
                <div className="font-serif text-[24px] font-black text-[#FFD662] w-[120px] shrink-0 leading-[1.1]">
                  ₹64.76 Cr
                </div>
                <div className="text-[13px] text-white/60 leading-[1.6]">
                  <strong>National Blockchain Framework</strong> allocation by MeitY for indigenous blockchain infrastructure.
                </div>
              </div>
              
              <div className="flex gap-4 items-start py-4 border-b border-[#FFD662]/10">
                <div className="font-serif text-[24px] font-black text-[#FFD662] w-[120px] shrink-0 leading-[1.1]">
                  34 Cr+
                </div>
                <div className="text-[13px] text-white/60 leading-[1.6]">
                  <strong>Documents verified</strong> across 8 states currently piloting limited blockchain e-governance.
                </div>
              </div>
              
              <div className="flex gap-4 items-start py-4 border-b border-[#FFD662]/10">
                <div className="font-serif text-[24px] font-black text-[#FFD662] w-[120px] shrink-0 leading-[1.1]">
                  47.3%
                </div>
                <div className="text-[13px] text-white/60 leading-[1.6]">
                  <strong>CAGR</strong> of the Indian blockchain market, projected to reach $4.3B by 2028.
                </div>
              </div>
              
              <div className="flex gap-4 items-start py-4">
                <div className="font-serif text-[24px] font-black text-[#FFD662] w-[120px] shrink-0 leading-[1.1]">
                  40%
                </div>
                <div className="text-[13px] text-white/60 leading-[1.6]">
                  <strong>Reduction in corruption</strong> in pilot public distribution systems using smart contracts.
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#FFD662]/10 text-center">
              <div className="inline-block px-4 py-1.5 bg-[#FFD662]/10 rounded-full text-[11px] font-bold text-[#FFD662] tracking-wide uppercase">
                Aligned with MeitY + C-DAC Challenge 2026
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
