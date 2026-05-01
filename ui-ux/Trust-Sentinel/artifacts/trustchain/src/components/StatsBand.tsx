export default function StatsBand() {
  const stats = [
    { value: "0", label: "Known Breaches" },
    { value: "99.9%", label: "Uptime" },
    { value: "12ms", label: "Latency" },
    { value: "256-bit", label: "Encryption" }
  ];

  return (
    <section className="bg-[#FFD662] py-0 overflow-hidden relative z-20">
      <div className="max-w-[1200px] mx-auto grid grid-cols-2 md:grid-cols-4 border-l border-[#00539C]/10">
        {stats.map((stat, i) => (
          <div 
            key={i} 
            className="p-8 md:p-10 border-r border-b md:border-b-0 border-[#00539C]/10 hover:bg-[#00539C]/5 transition-colors flex flex-col justify-center text-center md:text-left"
          >
            <div className="font-serif text-3xl md:text-[40px] font-black text-[#003F7A] leading-[1] tracking-[-1.5px] mb-1.5">
              {stat.value}
            </div>
            <div className="text-[13px] text-[#2C4064] font-medium">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
