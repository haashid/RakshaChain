import { motion } from "framer-motion";
import { ShieldCheck, Activity, Search, Users, Database, Key } from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: <Key className="w-5 h-5 text-[#00539C]" />,
      title: "Smart Contract Escrow",
      desc: "Funds are held in programmable escrow and only released when verified milestones are met."
    },
    {
      icon: <Activity className="w-5 h-5 text-[#00539C]" />,
      title: "AI Anomaly Detection",
      desc: "Real-time flagging of unusual payment velocities, duplicate invoices, or suspicious wallets."
    },
    {
      icon: <Search className="w-5 h-5 text-[#00539C]" />,
      title: "Public Ledger Explorer",
      desc: "Citizens act as auditors. Every rupee is traceable from treasury down to the final contractor."
    },
    {
      icon: <Users className="w-5 h-5 text-[#00539C]" />,
      title: "Multi-signature Approval",
      desc: "Require cryptographically signed approvals from multiple independent departments to release funds."
    },
    {
      icon: <Database className="w-5 h-5 text-[#00539C]" />,
      title: "Immutable Audit Trail",
      desc: "Once written to the blockchain, records cannot be altered, backdated, or deleted by any admin."
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-[#00539C]" />,
      title: "Role-based Access Control",
      desc: "Granular permissions ensure officials can only authorize payments within their jurisdiction."
    }
  ];

  return (
    <section id="features" className="bg-[#00539C] py-24 md:py-32">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="text-center mb-16">
          <span className="text-[11px] font-bold tracking-[2px] uppercase text-[#FFD662] mb-3.5 block">
            Platform Capabilities
          </span>
          <h2 className="font-serif text-3xl md:text-[48px] font-extrabold text-white leading-[1.1] tracking-[-1.5px] mb-4">
            Built for mission-critical<br />transparency.
          </h2>
          <p className="text-[16px] text-white/50 font-light max-w-[600px] mx-auto leading-[1.75]">
            A complete suite of cryptographic tools designed specifically for government procurement and public fund management.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white/5 border border-[#FFD662]/15 rounded-[18px] p-7 transition-all hover:bg-white/10 hover:border-[#FFD662]/30 hover:-translate-y-1 relative overflow-hidden group"
            >
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#FFD662] scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
              
              <div className="w-[46px] h-[46px] rounded-[12px] bg-[#FFD662]/15 border border-[#FFD662]/20 flex items-center justify-center mb-5">
                <div className="text-[#FFD662]">
                  {feature.icon}
                </div>
              </div>
              <h3 className="text-[16px] font-bold text-[#FFD662] mb-2">{feature.title}</h3>
              <p className="text-[13px] text-white/50 leading-[1.65]">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
