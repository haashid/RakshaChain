import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const ids = ["hero", "problem", "data", "solution", "dashboard", "simulator", "features", "impact"];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveTab(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-30% 0px -60% 0px",
        threshold: 0,
      }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const navLinks = [
    { id: "hero", label: "Home" },
    { id: "problem", label: "Problem" },
    { id: "data", label: "Data" },
    { id: "dashboard", label: "Dashboard" },
    { id: "simulator", label: "Attack Lab" },
    { id: "features", label: "Features" },
    { id: "impact", label: "Impact" },
  ];

  return (
    <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-48px)] max-w-5xl">
      <nav
        className={cn(
          "flex items-center p-2 pl-5 rounded-full transition-all duration-300 gap-1",
          "bg-[#00539C] shadow-[0_8px_32px_rgba(0,83,156,0.22)] border border-[#FFD662]/25",
          scrolled && "bg-[#003F7A]/95 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,83,156,0.35)]"
        )}
      >
        <button
          onClick={() => scrollTo("hero")}
          className="flex items-center gap-2 font-serif font-bold text-[15px] text-[#FFD662] tracking-tight mr-2 whitespace-nowrap hover:opacity-80 transition-opacity"
        >
          <img
            src="/logo.png"
            alt="RakshaChain logo"
            className="w-[34px] h-[34px] object-contain shrink-0 drop-shadow-[0_0_6px_rgba(255,214,98,0.5)]"
          />
          RakshaChain
        </button>

        <div className="hidden lg:flex flex-1 gap-0.5 items-center">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className={cn(
                "px-4 py-2 rounded-full text-[13px] font-medium transition-all duration-200 whitespace-nowrap",
                activeTab === link.id
                  ? "bg-[#FFD662] text-[#003F7A] font-semibold"
                  : "text-white/65 hover:text-white hover:bg-white/10"
              )}
            >
              {link.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 ml-auto">
          <button
            onClick={() => scrollTo("dashboard")}
            className="hidden sm:inline-flex items-center gap-1.5 font-sans font-semibold text-[13px] px-5 py-2.5 rounded-full transition-all duration-200 whitespace-nowrap bg-white/10 text-white hover:bg-white/20"
          >
            View Ledger
          </button>
          <button
            onClick={() => scrollTo("simulator")}
            className="inline-flex items-center gap-1.5 font-sans font-semibold text-[13px] px-5 py-2.5 rounded-full transition-all duration-200 whitespace-nowrap bg-[#FFD662] text-[#003F7A] hover:bg-[#F0C440] hover:-translate-y-px hover:shadow-[0_8px_32px_rgba(255,214,98,0.35)]"
          >
            Run Simulation
          </button>
        </div>
      </nav>
    </div>
  );
}
