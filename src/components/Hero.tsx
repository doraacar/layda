import { useEffect, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  const [loaded, setLoaded] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      ref={ref}
      id="hero"
      className="relative w-full h-screen min-h-[640px] overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[8000ms] ease-out"
        style={{
          backgroundImage:
            'url(/heromarble.webp)',
          transform: loaded ? 'scale(1.04)' : 'scale(1)',
        }}
      />

      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/60" />

      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
        <div
          className={`transition-all duration-1000 delay-300 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="font-sans text-[10px] md:text-xs tracking-[0.4em] uppercase text-[#C9A96E] mb-6 font-medium">
            Doğal Taş & Mermer
          </p>
        </div>

        <div
          className={`transition-all duration-1000 delay-500 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-white leading-[1.08] tracking-tight max-w-5xl">
            Doğanın İmzası,
            <br />
            <em className="italic font-medium">Evinizin Zarafeti</em>
          </h1>
        </div>

        <div
          className={`transition-all duration-1000 delay-700 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="w-16 h-px bg-[#C9A96E] mx-auto mt-8 mb-8" />
          <div className="relative max-w-md">
            <div className="absolute inset-0 bg-gradient-to-b from-slate-800/40 via-slate-700/35 to-slate-800/40 rounded-sm blur-md" />
            <p className="relative font-sans text-sm md:text-base text-white font-light tracking-wide leading-relaxed px-6 py-5">
              Yaşam alanlarınıza mermerin asaletini taşıyın.
              <br className="hidden md:block" />
              Her yüzey, doğanın benzersiz bir eseri.
            </p>
          </div>
        </div>

        <div
          className={`flex flex-col sm:flex-row gap-4 mt-10 transition-all duration-1000 delay-[900ms] ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <a
            href="#koleksiyonlar"
            className="font-sans text-xs tracking-[0.25em] uppercase font-medium px-10 py-4 bg-white text-[#2C2926] hover:bg-[#C9A96E] hover:text-white transition-all duration-300 hover:tracking-[0.3em]"
          >
            Koleksiyonu İncele
          </a>
          <a
            href="#hakkimizda"
            className="font-sans text-xs tracking-[0.25em] uppercase font-medium px-10 py-4 border border-white/60 text-white hover:border-white hover:bg-white/10 transition-all duration-300"
          >
            Hikayemiz
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <p className="font-sans text-[9px] tracking-[0.3em] uppercase text-white/50">
          Keşfet
        </p>
        <a
          href="#koleksiyonlar"
          className="text-white/50 hover:text-white transition-colors duration-300 animate-bounce"
        >
          <ArrowDown size={18} />
        </a>
      </div>
    </section>
  );
}
