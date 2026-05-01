import { Shield, ArrowRightLeft, Activity, CheckCircle, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

export function Dashboard({ attackState, logs }: { attackState: string, logs: string[] }) {
  const isAttacking = attackState === 'active';
  const isRecovering = attackState === 'recovering';
  const isNormal = attackState === 'idle';

  return (
    <div id="dashboard" className="flex flex-col gap-6">
      {/* Detection Engine Panel */}
      <div className="bg-white border border-[#00539C]/15 rounded-[20px] shadow-[0_2px_12px_rgba(0,83,156,0.08)] overflow-hidden transition-all duration-300">
        <div className="px-5 py-4 border-b border-[#00539C]/15 bg-[#FFF9E0] flex items-center justify-between">
          <div className="flex items-center gap-2 text-[13px] font-bold text-[#0A1628]">
            <Shield className="w-4 h-4 text-[#00539C]" />
            Detection Engine Status
          </div>
          <div className={cn(
            "px-3 py-1 rounded-full text-[11px] font-bold tracking-wide transition-colors",
            isAttacking ? "bg-[#FDECEA] text-[#D93025]" : "bg-[#E6F4ED] text-[#1A7A4A]"
          )}>
            {isAttacking ? "SYSTEM ALERT" : "SYSTEM OPTIMAL"}
          </div>
        </div>
        
        <div className="p-5 flex flex-col gap-2.5">
          <StatusRow label="Velocity Anomaly Check" isError={isAttacking} value={isAttacking ? "FAIL (High)" : "PASS"} />
          <StatusRow label="Duplicate Hash Check" isError={false} value="PASS" />
          <StatusRow label="Wallet Reputation Score" isError={false} value="PASS (98/100)" />
          <StatusRow label="Smart Contract Escrow" isError={false} value="LOCKED" />
          <StatusRow label="Consensus Verification" isError={isAttacking} value={isAttacking ? "STALLED" : "SYNCED"} />

          <AnimatePresence>
            {isAttacking && (
              <motion.div 
                initial={{ opacity: 0, y: -10, height: 0 }}
                animate={{ opacity: 1, y: 0, height: 'auto' }}
                exit={{ opacity: 0, y: -10, height: 0 }}
                className="mt-2 bg-[#FDECEA] border-[1.5px] border-[#FECACA] rounded-[14px] p-4"
              >
                <div className="text-[15px] font-extrabold text-[#D93025] mb-1">ATTACK DETECTED</div>
                <div className="text-[12px] text-[#7F1D1D] leading-[1.6]">
                  Abnormal transaction patterns detected. Funds automatically locked in escrow. Manual audit required for release.
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Live Transaction Feed */}
      <div className="bg-white border border-[#00539C]/15 rounded-[20px] shadow-[0_2px_12px_rgba(0,83,156,0.08)] overflow-hidden h-[400px] flex flex-col">
        <div className="px-5 py-4 border-b border-[#00539C]/15 bg-[#EBF3FF] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2 text-[13px] font-bold text-[#0A1628]">
            <Activity className="w-4 h-4 text-[#00539C]" />
            Live Network Feed
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#1A7A4A] animate-pulse" />
            <span className="text-[11px] font-mono text-[#5C7099]">POLYGON-TEST</span>
          </div>
        </div>

        <div className="p-5 overflow-y-auto flex-1 flex flex-col gap-2.5">
          <AnimatePresence initial={false}>
            {logs.map((log, idx) => {
              // Hacky parse of our log string format
              const isFraud = log.includes("FRAUD") || (isAttacking && idx < 3);
              const amount = log.split("]")[0]?.replace("[", "") || "₹0";
              const details = log.split("] ")[1] || log;

              return (
                <motion.div
                  key={`${log}-${idx}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={cn(
                    "border-[1.5px] rounded-[12px] p-3.5 bg-white transition-colors",
                    isFraud ? "border-[#D93025] bg-[#FDECEA]" : "border-[#00539C]/15 hover:border-[#00539C]/30"
                  )}
                >
                  <div className="flex justify-between items-start mb-1.5">
                    <div className="font-serif text-[16px] font-bold text-[#0A1628]">{amount}</div>
                    <div className="font-mono text-[10px] text-[#5C7099]">just now</div>
                  </div>
                  <div className="flex items-center gap-2 font-mono text-[11px] text-[#5C7099]">
                    <span className="text-[#00539C] font-bold">{details.split(' to ')[0]}</span>
                    <ArrowRightLeft className="w-3 h-3" />
                    <span>{details.split(' to ')[1]}</span>
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function StatusRow({ label, value, isError }: { label: string, value: string, isError: boolean }) {
  return (
    <div className="flex items-center justify-between border border-[#00539C]/10 rounded-[12px] px-4 py-3 bg-white">
      <div className="text-[13px] font-semibold text-[#0A1628] flex items-center gap-2">
        {isError ? (
          <XCircle className="w-4 h-4 text-[#D93025]" />
        ) : (
          <CheckCircle className="w-4 h-4 text-[#1A7A4A]" />
        )}
        {label}
      </div>
      <div className={cn(
        "text-[11px] font-mono",
        isError ? "text-[#D93025] font-bold" : "text-[#5C7099]"
      )}>
        {value}
      </div>
    </div>
  );
}
