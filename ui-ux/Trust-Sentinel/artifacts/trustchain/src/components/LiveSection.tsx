import { Dashboard } from "./Dashboard";
import { AttackSimulator } from "./AttackSimulator";

export function LiveSection({ 
  attackState, 
  logs,
  onLaunch,
  probability
}: { 
  attackState: string, 
  logs: string[],
  onLaunch: (type: string, intensity: string) => void,
  probability: number
}) {
  return (
    <section id="live" className="bg-white py-24 md:py-32 border-b border-[#00539C]/10">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="text-center mb-16">
          <span className="text-[11px] font-bold tracking-[2px] uppercase text-[#00539C] mb-3.5 block">
            Interactive Test Environment
          </span>
          <h2 className="font-serif text-3xl md:text-[48px] font-extrabold text-[#0A1628] leading-[1.1] tracking-[-1.5px] mb-4">
            See the Sentinel in action.
          </h2>
          <p className="text-[16px] text-[#5C7099] font-light max-w-[600px] mx-auto leading-[1.75]">
            Watch live testnet transactions flow through the ledger. Launch a simulated attack to see how RakshaChain's AI anomaly engine instantly freezes compromised funds.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <Dashboard attackState={attackState} logs={logs} />
          <AttackSimulator onLaunch={onLaunch} attackState={attackState} probability={probability} />
        </div>
      </div>
    </section>
  );
}
