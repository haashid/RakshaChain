import { useState, useEffect, useRef } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StatsBand from "@/components/StatsBand";
import ProblemSection from "@/components/ProblemSection";
import ScandalData from "@/components/ScandalData";
import SolutionSection from "@/components/SolutionSection";
import { LiveSection } from "@/components/LiveSection";
import HowItWorks from "@/components/HowItWorks";
import Features from "@/components/Features";
import Roles from "@/components/Roles";
import Impact from "@/components/Impact";
import Footer from "@/components/Footer";

const NORMAL_TXS = [
  "[84,50,000 MoRD-2024 to Infra Pvt Ltd]",
  "[12,00,000 NRHM-KA to MedSupply Co]",
  "[5,75,000 PMAY-G to BuildRight Ltd]",
  "[2,35,00,000 PMGSY-2024 to RoadWorks Corp]",
  "[18,40,000 NHM-RJ to PharmaDist Ltd]",
  "[67,00,000 MGNREGA-UP to LaborLink Pvt]"
];

export default function Home() {
  // 'idle' | 'active' | 'recovering'
  const [attackState, setAttackState] = useState<'idle' | 'active' | 'recovering'>('idle');
  const [logs, setLogs] = useState<string[]>(NORMAL_TXS.slice(0, 3));
  const [probability, setProbability] = useState(0);
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Add normal transactions every 3 seconds if idle
  useEffect(() => {
    if (attackState !== 'idle') return;

    const interval = setInterval(() => {
      const randomTx = NORMAL_TXS[Math.floor(Math.random() * NORMAL_TXS.length)];
      setLogs(prev => [randomTx, ...prev].slice(0, 10)); // keep last 10
    }, 3000);

    return () => clearInterval(interval);
  }, [attackState]);

  const handleLaunchAttack = (type: string, intensity: string) => {
    // Determine probability based on intensity
    let prob = 34;
    if (intensity === 'medium') prob = 67;
    if (intensity === 'high') prob = 94;

    setAttackState('active');
    setProbability(prob);

    // Flood logs with attack txs
    const attackLogs = [
      `[FRAUD_ALERT] Velocity spike detected`,
      `[FRAUD_ALERT] Escrow threshold bypassed`,
      `[FRAUD_ALERT] Multi-sig verification failed`,
      `[FRAUD_ALERT] Suspicious wallet identified`
    ];
    setLogs(prev => [...attackLogs, ...prev].slice(0, 10));

    // Auto recover after 5s
    if (timerRef.current) clearTimeout(timerRef.current);
    
    timerRef.current = setTimeout(() => {
      setAttackState('recovering');
      
      setTimeout(() => {
        setAttackState('idle');
        setProbability(0);
      }, 2000);
    }, 5000);
  };

  return (
    <div className="min-h-[100dvh] bg-[#FFFDF5] text-[#0A1628] font-sans selection:bg-[#FFD662] selection:text-[#003F7A]">
      <Navbar />
      
      <main>
        <Hero />
        <StatsBand />
        <ProblemSection />
        <ScandalData />
        <SolutionSection />
        <LiveSection 
          attackState={attackState} 
          logs={logs} 
          onLaunch={handleLaunchAttack}
          probability={probability}
        />
        <HowItWorks />
        <Features />
        <Roles />
        <Impact />
      </main>

      <Footer />
    </div>
  );
}
