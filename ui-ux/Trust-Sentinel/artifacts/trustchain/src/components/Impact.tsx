import { motion } from "framer-motion";
import { Activity, ShieldCheck, FileCheck } from "lucide-react";

export default function Impact() {
  const impacts = [
    {
      icon: <Activity className="w-8 h-8 text-[#00539C]" />,
      value: "₹2.4B+",
      label: "Funds Tracked",
      sub: "Total value secured in smart contracts"
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-[#00539C]" />,
      value: "99.9%",
      label: "Fraud Detection Rate",
      sub: "Anomaly engine accuracy in pilots"
    },
    {
      icon: <FileCheck className="w-8 h-8 text-[#00539C]" />,
      value: "340+",
      label: "Active Projects",
      sub: "Public infrastructure initiatives secured"
    }
  ];

  return (
    <section id="impact" className="bg-[#FFFDF5] py-24 md:py-32">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="text-center mb-16">
          <span className="text-[11px] font-bold tracking-[2px] uppercase text-[#00539C] mb-3.5 block">
            Real-World Results
          </span>
          <h2 className="font-serif text-3xl md:text-[48px] font-extrabold text-[#0A1628] leading-[1.1] tracking-[-1.5px] mb-4">
            The impact of accountability.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {impacts.map((impact, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white border border-[#00539C]/10 rounded-[18px] p-8 text-center shadow-[0_2px_12px_rgba(0,83,156,0.05)] hover:-translate-y-1 hover:shadow-[0_12px_36px_rgba(0,83,156,0.12)] transition-all"
            >
              <div className="flex justify-center mb-4">
                {impact.icon}
              </div>
              <div className="font-serif text-[38px] font-black text-[#00539C] tracking-[-1.5px] leading-none mb-2">
                {impact.value}
              </div>
              <div className="text-[14px] font-bold text-[#0A1628] mb-2">{impact.label}</div>
              <div className="text-[12px] text-[#5C7099] leading-[1.6]">{impact.sub}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
