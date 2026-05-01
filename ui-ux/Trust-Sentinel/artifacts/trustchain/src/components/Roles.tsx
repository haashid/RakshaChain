import { motion } from "framer-motion";
import { User, Shield, Briefcase, Eye } from "lucide-react";

export default function Roles() {
  const roles = [
    {
      icon: <Eye className="w-8 h-8 text-[#00539C]" />,
      title: "Citizen",
      desc: "View public ledger, track community projects, and act as decentralized auditors.",
      badge: "View Only"
    },
    {
      icon: <Shield className="w-8 h-8 text-[#00539C]" />,
      title: "Official",
      desc: "Manage allocations, define smart contract terms, and oversee multi-sig approvals.",
      badge: "Admin"
    },
    {
      icon: <Briefcase className="w-8 h-8 text-[#00539C]" />,
      title: "Contractor",
      desc: "Submit cryptographic proofs of work and receive automated escrow payouts.",
      badge: "Submit"
    },
    {
      icon: <User className="w-8 h-8 text-[#00539C]" />,
      title: "Auditor",
      desc: "Investigate anomalies using the AI detection engine and verify compliance.",
      badge: "Verify"
    }
  ];

  return (
    <section id="roles" className="bg-[#FFF9E0] py-24 md:py-32 border-b border-[#00539C]/10">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-[42px] font-extrabold text-[#0A1628] leading-[1.1] tracking-[-1.5px] mb-4">
            Permissioned Access
          </h2>
          <p className="text-[16px] text-[#5C7099] font-light max-w-[500px] mx-auto leading-[1.75]">
            Different stakeholders, different views, one shared reality.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {roles.map((role, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white border border-[#00539C]/15 rounded-[18px] p-8 text-center shadow-[0_2px_12px_rgba(0,83,156,0.05)] hover:border-[#00539C] hover:shadow-[0_8px_32px_rgba(0,83,156,0.15)] hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex justify-center mb-4">
                {role.icon}
              </div>
              <h3 className="font-serif text-[20px] font-bold text-[#0A1628] mb-2">{role.title}</h3>
              <p className="text-[12px] text-[#5C7099] leading-[1.65]">{role.desc}</p>
              <div className="inline-block mt-4 px-3.5 py-1 rounded-full text-[11px] font-bold bg-[#FFD662] text-[#003F7A] tracking-wide">
                {role.badge}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
