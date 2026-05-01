import { Shield, Activity, Lock, AlertTriangle, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Grainient from "./Grainient";

const scrollTo = (id: string) => {
  const el = document.getElementById(id);
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: "smooth" });
  }
};

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-[100dvh] bg-[#00539C] flex flex-col items-center justify-center text-center px-6 pt-[120px] pb-20 overflow-hidden">

      {/* Grainient animated background — subtle navy/yellow blend */}
      <div className="absolute inset-0 pointer-events-none">
        <Grainient
          color1="#FFD662"
          color2="#00539C"
          color3="#003F7A"
          timeSpeed={0.12}
          colorBalance={0.15}
          warpStrength={0.6}
          warpFrequency={3.5}
          warpSpeed={0.8}
          warpAmplitude={80}
          blendAngle={30}
          blendSoftness={0.12}
          rotationAmount={280}
          noiseScale={1.8}
          grainAmount={0.06}
          grainScale={2.5}
          grainAnimated={false}
          contrast={1.2}
          gamma={1.1}
          saturation={0.85}
          zoom={0.95}
          className="opacity-40"
        />
      </div>

      {/* Dot grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(255,214,98,0.6) 1px, transparent 1px)",
          backgroundSize: "36px 36px"
        }}
      />

      {/* Scrolling marquee strip */}
      <div className="absolute top-[76px] left-0 w-full overflow-hidden opacity-[0.08] pointer-events-none select-none">
        <div className="flex w-max animate-[marquee_50s_linear_infinite]">
          <span className="text-[110px] font-black text-[#FFD662] uppercase tracking-tighter whitespace-nowrap leading-none">
            PUBLIC FUNDS • TRANSPARENT SYSTEMS • ATTACK TESTED • RAKSHACHAIN SENTINEL •&nbsp;
          </span>
          <span className="text-[110px] font-black text-[#FFD662] uppercase tracking-tighter whitespace-nowrap leading-none">
            PUBLIC FUNDS • TRANSPARENT SYSTEMS • ATTACK TESTED • RAKSHACHAIN SENTINEL •&nbsp;
          </span>
        </div>
      </div>

      <div className="relative z-10 max-w-[820px] mx-auto w-full flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="inline-flex items-center gap-2 bg-[#FFD662]/15 border border-[#FFD662]/30 rounded-full px-4 py-1.5 mb-8"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-[#FFD662] animate-pulse" />
          <span className="text-[12px] font-bold tracking-[1.5px] uppercase text-[#FFD662]">
            Live Monitoring • Polygon Testnet
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-serif text-5xl md:text-[88px] font-black leading-[1] tracking-[-2.5px] text-white mb-6"
        >
          <span className="italic font-normal text-[#FFD662]">Public funds.</span><br />
          Cryptographic trust.<br />
          <span className="text-[#FFD662]">Attack tested.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-[17px] text-white/60 font-light leading-[1.75] max-w-[500px] mb-11"
        >
          Track every transaction. Simulate attacks. Detect fraud instantly.
          Built for public accountability at scale.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-wrap gap-3 justify-center"
        >
          <button
            onClick={() => scrollTo("simulator")}
            className="inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-8 py-3.5 rounded-full bg-[#FFD662] text-[#003F7A] transition-all hover:bg-[#F0C440] hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(255,214,98,0.35)]"
          >
            <AlertTriangle className="w-4 h-4" /> Run Simulation
          </button>
          <button
            onClick={() => scrollTo("dashboard")}
            className="inline-flex items-center justify-center gap-2 font-sans font-semibold text-[15px] px-8 py-3.5 rounded-full bg-white/10 text-white transition-all hover:bg-white/20"
          >
            View Dashboard <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-14 flex flex-wrap gap-8 justify-center font-mono text-[12px] text-white/45"
        >
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-[#FFD662]/70" />
            <span><strong className="text-white/75 font-semibold">SHA-256</strong> verified</span>
          </div>
          <span className="hidden sm:inline text-white/20">•</span>
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-[#FFD662]/70" />
            <span><strong className="text-white/75 font-semibold">99.9%</strong> detection rate</span>
          </div>
          <span className="hidden sm:inline text-white/20">•</span>
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-[#FFD662]/70" />
            <span><strong className="text-white/75 font-semibold">₹2.4B+</strong> tracked</span>
          </div>
        </motion.div>
      </div>

      {/* Yellow arc bottom */}
      <div className="absolute -bottom-[60px] left-1/2 -translate-x-1/2 w-[140%] h-[180px] bg-[#FFFDF5] rounded-t-[100%]" />
    </section>
  );
}
