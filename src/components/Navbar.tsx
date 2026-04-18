import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Koleksiyonlar', href: '#koleksiyonlar' },
  { label: 'Hakkımızda', href: '#hakkimizda' },
  { label: 'Mağazalar', href: '#magazalar' },
  { label: 'İletişim', href: '#iletisim' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#F8F6F2]/95 backdrop-blur-sm shadow-sm border-b border-[#DDD9D0]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-20 lg:h-24">
            <a
              href="#"
              className="flex items-center group"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <div className="flex flex-col leading-none">
                <span
                  className={`font-serif text-2xl lg:text-3xl font-semibold tracking-wide transition-colors duration-500 ${
                    isScrolled ? 'text-[#2C2926]' : 'text-white'
                  }`}
                >
                  Laydastone
                </span>
                <span
                  className={`font-sans text-[9px] tracking-[0.3em] uppercase transition-colors duration-500 mt-0.5 ${
                    isScrolled ? 'text-[#C9A96E]' : 'text-[#C9A96E]'
                  }`}
                >
                  Natural Stone & Marble
                </span>
              </div>
            </a>

            <div className="hidden lg:flex items-center gap-10">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`font-sans text-xs tracking-[0.18em] uppercase font-medium transition-all duration-300 relative group ${
                    isScrolled
                      ? 'text-[#5E5550] hover:text-[#2C2926]'
                      : 'text-white/85 hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-1 left-0 w-0 h-px transition-all duration-300 group-hover:w-full ${
                      isScrolled ? 'bg-[#C9A96E]' : 'bg-white'
                    }`}
                  />
                </a>
              ))}
              <a
                href="#iletisim"
                className={`font-sans text-xs tracking-[0.18em] uppercase font-medium px-6 py-2.5 border transition-all duration-300 ${
                  isScrolled
                    ? 'border-[#2C2926] text-[#2C2926] hover:bg-[#2C2926] hover:text-white'
                    : 'border-white text-white hover:bg-white hover:text-[#2C2926]'
                }`}
              >
                Teklif Al
              </a>
            </div>

            <button
              className={`lg:hidden p-2 transition-colors duration-300 ${
                isScrolled ? 'text-[#2C2926]' : 'text-white'
              }`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Menü"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ${
          isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-[#2C2926]/60 backdrop-blur-sm"
          onClick={() => setIsMenuOpen(false)}
        />
        <div
          className={`absolute top-0 right-0 h-full w-72 bg-[#F8F6F2] shadow-2xl transition-transform duration-500 ${
            isMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex flex-col h-full">
            <div className="flex items-center justify-between px-8 h-20 border-b border-[#DDD9D0]">
              <span className="font-serif text-xl text-[#2C2926]">Laydastone</span>
              <button
                onClick={() => setIsMenuOpen(false)}
                className="text-[#5E5550] hover:text-[#2C2926] transition-colors"
              >
                <X size={22} />
              </button>
            </div>
            <div className="flex flex-col px-8 pt-10 gap-1">
              {navLinks.map((link, i) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="font-sans text-sm tracking-[0.2em] uppercase text-[#5E5550] hover:text-[#2C2926] py-4 border-b border-[#EAE6E0] transition-colors duration-200"
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#iletisim"
                onClick={handleLinkClick}
                className="mt-8 font-sans text-sm tracking-[0.2em] uppercase font-medium px-6 py-3.5 bg-[#2C2926] text-white text-center hover:bg-[#403C38] transition-colors duration-300"
              >
                Teklif Al
              </a>
            </div>
            <div className="mt-auto px-8 pb-10">
              <p className="font-sans text-xs text-[#9A9087] tracking-wider">
                © 2024 Laydastone
              </p>
              <p className="font-sans text-xs text-[#C9A96E] tracking-wider mt-1">
                Natural Stone & Marble
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
