import { motion } from "framer-motion";

export default function HowItWorks() {
  const steps = [
    {
      num: "1",
      title: "Digitize & Hash",
      desc: "Every tender, invoice, and contractor identity is verified using Aadhaar/PAN and hashed onto the immutable public ledger."
    },
    {
      num: "2",
      title: "Smart Escrow",
      desc: "Allocated funds are locked in a programmable smart contract. They cannot be moved manually or diverted to shadow accounts."
    },
    {
      num: "3",
      title: "Automated Release",
      desc: "Only when multi-party cryptographic signatures confirm milestone completion does the AI engine authorize the release of funds."
    }
  ];

  return (
    <section className="bg-white py-24 md:py-32">
      <div className="max-w-[1000px] mx-auto px-6 md:px-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-[#00539C] rounded-[28px] p-10 md:p-16 shadow-2xl relative overflow-hidden"
        >
          <div 
            className="absolute inset-0 pointer-events-none opacity-20" 
            style={{
              backgroundImage: "radial-gradient(circle, rgba(255,214,98,0.5) 1px, transparent 1px)",
              backgroundSize: "34px 34px"
            }}
          />

          <div className="relative z-10">
            <div className="text-center mb-14">
              <h2 className="font-serif text-3xl md:text-[42px] font-extrabold text-white leading-[1.1] tracking-[-1.5px] mb-4">
                How RakshaChain Works
              </h2>
              <p className="text-[15px] text-white/60 font-light max-w-[500px] mx-auto leading-[1.75]">
                Replacing paper-based trust with cryptographic proofs.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4 lg:gap-8">
              {steps.map((step, i) => (
                <div key={i} className="text-center relative">
                  {i < steps.length - 1 && (
                    <div className="hidden md:block absolute top-6 left-[60%] right-[-40%] h-[2px] bg-gradient-to-r from-[#FFD662]/50 to-transparent z-0" />
                  )}
                  <div className="w-[52px] h-[52px] rounded-full bg-[#FFD662] flex items-center justify-center font-serif text-[22px] font-black text-[#003F7A] mx-auto mb-6 relative z-10 shadow-[0_0_0_6px_rgba(255,214,98,0.15)]">
                    {step.num}
                  </div>
                  <h3 className="font-serif text-[18px] font-bold text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="text-[13px] text-white/55 leading-[1.7] max-w-[260px] mx-auto">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
