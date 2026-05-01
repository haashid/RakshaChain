import { useState } from "react";
import { Zap, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";

export function AttackSimulator({ 
  onLaunch, 
  attackState,
  probability
}: { 
  onLaunch: (type: string, intensity: string) => void,
  attackState: string,
  probability: number
}) {
  const [selectedAttack, setSelectedAttack] = useState("spam");
  const [intensity, setIntensity] = useState("high");

  const attacks = [
    { id: "dup", name: "Duplicate Transaction", desc: "Submit identical invoices sequentially" },
    { id: "inf", name: "Inflate Amount", desc: "Modify escrow release thresholds" },
    { id: "spam", name: "Rapid Transactions", desc: "Flood network with micro-transfers" },
    { id: "wallet", name: "Fake Wallet", desc: "Route funds to unregistered contractor" },
  ];

  const isAttacking = attackState === 'active';
  const isRecovering = attackState === 'recovering';
  const isBusy = isAttacking || isRecovering;

  return (
    <div id="simulator" className="bg-white border-[1.5px] border-[#00539C]/15 rounded-[24px] overflow-hidden shadow-[0_2px_12px_rgba(0,83,156,0.08)]">
      {/* Topbar */}
      <div className="bg-[#003F7A] px-6 py-4 flex items-center gap-3">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
        </div>
        <div className="text-[12px] font-mono text-white/50 ml-2 flex items-center gap-2">
          <Terminal className="w-3.5 h-3.5" />
          simulator_console.sh
        </div>
        <div className="ml-auto text-[11px] font-mono text-[#FFD662]">
          {isAttacking ? "EXECUTING..." : isRecovering ? "RECOVERING..." : "READY"}
        </div>
      </div>

      <div className="p-8">
        <div className="text-[14px] font-bold text-[#0A1628] mb-4">1. Select Attack Vector</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
          {attacks.map(atk => (
            <div 
              key={atk.id}
              onClick={() => !isBusy && setSelectedAttack(atk.id)}
              className={cn(
                "border-[1.5px] rounded-[16px] p-4 cursor-pointer transition-all flex gap-3 items-start",
                selectedAttack === atk.id 
                  ? "border-[#D93025] bg-[#FDECEA]" 
                  : "border-[#00539C]/15 hover:border-[#D93025]/30 hover:bg-slate-50",
                isBusy && "opacity-50 cursor-not-allowed"
              )}
            >
              <div className={cn(
                "w-5 h-5 rounded-[6px] border-2 flex items-center justify-center shrink-0 mt-0.5 transition-colors",
                selectedAttack === atk.id ? "bg-[#D93025] border-[#D93025]" : "border-[#00539C]/20"
              )}>
                {selectedAttack === atk.id && <div className="w-2 h-2 bg-white rounded-[2px]" />}
              </div>
              <div>
                <div className="text-[13px] font-bold text-[#0A1628] mb-1">{atk.name}</div>
                <div className="text-[11px] text-[#5C7099] leading-[1.4]">{atk.desc}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-[14px] font-bold text-[#0A1628] mb-4">2. Intensity</div>
        <div className="flex gap-2 mb-8">
          {["low", "medium", "high"].map(level => (
            <button
              key={level}
              disabled={isBusy}
              onClick={() => setIntensity(level)}
              className={cn(
                "px-5 py-2 rounded-full text-[12px] font-bold uppercase tracking-wider transition-all",
                intensity === level 
                  ? "bg-[#0A1628] text-white" 
                  : "bg-slate-100 text-[#5C7099] hover:bg-slate-200",
                isBusy && "opacity-50 cursor-not-allowed"
              )}
            >
              {level}
            </button>
          ))}
        </div>

        <button
          onClick={() => onLaunch(selectedAttack, intensity)}
          disabled={isBusy}
          className={cn(
            "w-full py-4 rounded-[14px] font-bold text-[15px] flex items-center justify-center gap-2 transition-all",
            isBusy 
              ? "bg-[#D93025]/50 text-white cursor-not-allowed" 
              : "bg-[#D93025] text-white hover:bg-[#B82419] hover:shadow-[0_6px_20px_rgba(217,48,37,0.4)]"
          )}
        >
          <Zap className="w-5 h-5" />
          {isAttacking ? "ATTACK IN PROGRESS..." : isRecovering ? "RECOVERING NETWORK..." : "LAUNCH SIMULATED ATTACK"}
        </button>
      </div>

      {/* Footer console */}
      <div className="bg-[#FFF9E0] border-t border-[#00539C]/10 px-6 py-4 flex justify-between items-center text-[12px] font-mono">
        <div className="text-[#5C7099]">
          FRAUD_PROB: <strong className={cn(
            isAttacking ? "text-[#D93025]" : "text-[#0A1628]"
          )}>{probability}%</strong>
        </div>
        <div className="text-[#5C7099]">
          TARGET: <strong>SMART_CONTRACT_V2</strong>
        </div>
      </div>
    </div>
  );
}
