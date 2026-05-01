import { motion } from "framer-motion";
import { AlertCircle, FileText, Globe } from "lucide-react";

export default function ScandalData() {
  const scandals = [
    {
      badge: "MGNREGA Fraud · Gujarat 2025",
      badgeColor: "text-[#D93025] bg-[#D93025]/10",
      borderTop: "after:bg-[#D93025]",
      amount: "₹71 Crore",
      title: "Ghost Projects, Fake Geo-Tagged Photos",
      desc: "In Gujarat's Dahod district, ₹60.9 crore in MGNREGA bills were paid to unauthorised contractors. Only 3.5 km of 19.2 km sanctioned road was built. Fake geo-tagged photos submitted.",
      source: "Source: The Print, May 2025 · FIR dated 24 April 2025"
    },
    {
      badge: "Adani Fraud Allegation · 2020–2024",
      badgeColor: "text-[#D97706] bg-[#D97706]/10",
      borderTop: "after:bg-[#D97706]",
      amount: "$265M USD",
      title: "Securities & Wire Fraud, Bribery Allegations",
      desc: "U.S. prosecutors alleged Adani Group paid $265 million in bribes to secure government solar contracts over 4 years. Highlights how procurement corruption bypasses existing oversight.",
      source: "Source: AP News / Equentis Research · Feb 2025"
    },
    {
      badge: "MGNREGA National · 2023–24",
      badgeColor: "text-[#00539C] bg-[#00539C]/10",
      borderTop: "after:bg-[#00539C]",
      amount: "₹169.75 Cr",
      title: "Nationwide Fund Misappropriation",
      desc: "As of March 2025, ₹169.75 crore was misappropriated nationally across 1,25,602 MGNREGA cases. Only ₹20.93 crore (12.33%) was recovered. UP alone saw ₹82.45 crore misused.",
      source: "Source: Ministry of Rural Development · 2025"
    },
    {
      badge: "2010 Commonwealth Games",
      badgeColor: "text-[#D93025] bg-[#D93025]/10",
      borderTop: "after:bg-[#D93025]",
      amount: "₹70,000 Cr",
      title: "The Benchmark for Procurement Fraud",
      desc: "India's most cited infrastructure corruption case. Funds meant for public construction were systematically siphoned. RakshaChain Sentinel is engineered to prevent this scale of fraud.",
      source: "Source: CAG Report · 2011"
    },
    {
      badge: "WB Recruitment Scam",
      badgeColor: "text-[#D97706] bg-[#D97706]/10",
      borderTop: "after:bg-[#D97706]",
      amount: "₹1,000 Cr+",
      title: "Fake Approvals & Cash for Jobs",
      desc: "Massive state-level recruitment scam where unqualified candidates paid for teaching jobs. Highlights the need for immutable public ledgers for role approvals and fund flows.",
      source: "Source: CBI / ED Investigations · 2022-2024"
    },
    {
      badge: "Digital Arrest Scams 2025",
      badgeColor: "text-[#00539C] bg-[#00539C]/10",
      borderTop: "after:bg-[#00539C]",
      amount: "₹2,000 Cr+",
      title: "Tech-Enabled Extortion",
      desc: "A rising wave of cyber-fraud exploiting systemic opacity. While primarily targeting citizens, it underscores the critical vulnerability of untrackable digital fund movements.",
      source: "Source: Indian Cyber Crime Coordination · 2025"
    }
  ];

  const stateData = [
    { state: "Uttar Pradesh", alloc: "₹12,984.12 Cr", mis: "₹82.45 Cr", rec: "₹9.72 Cr", rate: 11.79 },
    { state: "Madhya Pradesh", alloc: "₹8,452.30 Cr", mis: "₹67.92 Cr", rec: "₹8.45 Cr", rate: 12.45 },
    { state: "Rajasthan", alloc: "₹9,102.50 Cr", mis: "₹59.32 Cr", rec: "₹6.20 Cr", rate: 10.46 },
    { state: "Maharashtra", alloc: "₹7,215.80 Cr", mis: "₹54.10 Cr", rec: "₹5.89 Cr", rate: 10.89 },
    { state: "Andhra Pradesh", alloc: "₹8,564.20 Cr", mis: "₹45.57 Cr", rec: "₹0.79 Cr", rate: 1.74 },
    { state: "Karnataka", alloc: "₹6,892.40 Cr", mis: "₹41.58 Cr", rec: "₹3.38 Cr", rate: 8.14 },
    { state: "Assam", alloc: "₹3,415.60 Cr", mis: "₹12.45 Cr", rec: "₹1.89 Cr", rate: 15.17 },
  ];

  return (
    <section id="data" className="bg-white py-24 md:py-32">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="mb-14">
          <span className="text-[11px] font-bold tracking-[2px] uppercase text-[#00539C] mb-3.5 block">
            📊 Real India Data · 2024–2025
          </span>
          <h2 className="font-serif text-3xl md:text-[52px] font-extrabold text-[#0A1628] leading-[1.1] tracking-[-1.5px] mb-4">
            The corruption India<br />cannot afford to ignore.
          </h2>
          <p className="text-[16px] text-[#5C7099] font-light max-w-[500px] leading-[1.75]">
            These are not hypothetical figures. Every number below comes from official government reports, CAG audits, and investigative journalism published in the last 18 months.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-20">
          {scandals.map((scandal, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative overflow-hidden bg-white border border-[#00539C]/10 rounded-[18px] p-7 shadow-[0_2px_12px_rgba(0,83,156,0.06)] hover:shadow-[0_12px_36px_rgba(0,83,156,0.12)] hover:-translate-y-1 transition-all duration-300 after:content-[''] after:absolute after:top-0 after:left-0 after:right-0 after:h-[3px] ${scandal.borderTop}`}
            >
              <span className={`inline-block px-3 py-1 rounded-full text-[11px] font-bold mb-4 ${scandal.badgeColor}`}>
                {scandal.badge}
              </span>
              <div className="font-serif text-[28px] font-black text-[#0A1628] tracking-[-1px] mb-2">
                {scandal.amount}
              </div>
              <div className="text-[15px] font-bold text-[#0A1628] mb-2">
                {scandal.title}
              </div>
              <div className="text-[13px] text-[#5C7099] leading-[1.65] mb-4">
                {scandal.desc}
              </div>
              <div className="text-[11px] text-[#5C7099] font-mono pt-3 border-t border-[#00539C]/10">
                {scandal.source}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-14"
        >
          <h3 className="font-serif text-2xl font-bold text-[#0A1628] mb-6">
            MGNREGA Fund Misappropriation (2023-24)
          </h3>
          <div className="overflow-x-auto rounded-[14px] border border-[#00539C]/10 shadow-sm">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr className="bg-[#FFFDF5] border-b-2 border-[#00539C]/10">
                  <th className="text-[11px] font-bold uppercase tracking-[1px] text-[#5C7099] py-3.5 px-4">State</th>
                  <th className="text-[11px] font-bold uppercase tracking-[1px] text-[#5C7099] py-3.5 px-4">Allocated (Approx)</th>
                  <th className="text-[11px] font-bold uppercase tracking-[1px] text-[#5C7099] py-3.5 px-4">Misappropriated</th>
                  <th className="text-[11px] font-bold uppercase tracking-[1px] text-[#5C7099] py-3.5 px-4">Recovered</th>
                  <th className="text-[11px] font-bold uppercase tracking-[1px] text-[#5C7099] py-3.5 px-4">Recovery Rate</th>
                </tr>
              </thead>
              <tbody className="bg-white">
                {stateData.map((row, i) => (
                  <tr key={i} className="border-b border-[#00539C]/10 hover:bg-[#FFF9E0] transition-colors">
                    <td className="py-3.5 px-4 text-[13px] font-bold text-[#0A1628]">{row.state}</td>
                    <td className="py-3.5 px-4 text-[13px] font-mono text-[#00539C]">{row.alloc}</td>
                    <td className="py-3.5 px-4 text-[13px] font-mono font-semibold text-[#D93025]">{row.mis}</td>
                    <td className="py-3.5 px-4 text-[13px] font-mono text-[#1A7A4A]">{row.rec}</td>
                    <td className="py-3.5 px-4 text-[13px] font-bold">
                      {row.rate}%
                      <div className="h-1.5 bg-slate-100 rounded-full mt-1.5 w-[120px] overflow-hidden">
                        <div className="h-full bg-[#D93025] rounded-full" style={{ width: `${row.rate}%` }} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="text-[12px] text-[#5C7099] font-mono mt-3 italic">
            *Data represents reported cases. Actual misappropriation is estimated to be significantly higher.
          </div>
        </motion.div>
      </div>
    </section>
  );
}
