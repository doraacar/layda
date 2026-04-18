import { Instagram, Facebook, Youtube } from 'lucide-react';

const footerLinks = {
  koleksiyonlar: [
    'Mermer Masalar',
    'Mutfak Tezgahları',
    'Banyo Serileri',
    'Dekoratif Objeler',
    'Özel Siparişler',
  ],
  kurumsal: ['Hakkımızda', 'Mağazalarımız', 'Kariyer', 'Basın', 'Sürdürülebilirlik'],
  destek: ['Sıkça Sorulan Sorular', 'Ölçü & Montaj', 'Bakım Rehberi', 'Kargo & Teslimat', 'İletişim'],
};

const socials = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Youtube, href: '#', label: 'YouTube' },
];

export default function Footer() {
  return (
    <footer className="bg-[#1A1816] pt-20 pb-10 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h3 className="font-serif text-3xl text-white tracking-wide">Laydastone</h3>
              <p className="font-sans text-[9px] tracking-[0.35em] uppercase text-[#C9A96E] mt-1">
                Natural Stone & Marble
              </p>
            </div>
            <p className="font-sans text-xs text-white/45 leading-[1.9] max-w-xs mb-8">
              1999'dan bu yana doğanın en güzel taşlarını hayat alanlarınıza taşıyoruz. Kalite, estetik ve güven bizim mottomuz.
            </p>
            <div className="flex items-center gap-3">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="w-9 h-9 border border-white/15 flex items-center justify-center text-white/40 hover:text-white hover:border-[#C9A96E] transition-all duration-300"
                  >
                    <Icon size={14} />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h4 className="font-sans text-[9px] tracking-[0.35em] uppercase text-[#C9A96E] font-medium mb-5">
              Koleksiyonlar
            </h4>
            <ul className="space-y-3">
              {footerLinks.koleksiyonlar.map((item) => (
                <li key={item}>
                  <a
                    href="#koleksiyonlar"
                    className="font-sans text-xs text-white/45 hover:text-white transition-colors duration-200"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-sans text-[9px] tracking-[0.35em] uppercase text-[#C9A96E] font-medium mb-5">
              Kurumsal
            </h4>
            <ul className="space-y-3">
              {footerLinks.kurumsal.map((item) => (
                <li key={item}>
                  <a
                    href="#hakkimizda"
                    className="font-sans text-xs text-white/45 hover:text-white transition-colors duration-200"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-sans text-[9px] tracking-[0.35em] uppercase text-[#C9A96E] font-medium mb-5">
              Destek
            </h4>
            <ul className="space-y-3">
              {footerLinks.destek.map((item) => (
                <li key={item}>
                  <a
                    href="#iletisim"
                    className="font-sans text-xs text-white/45 hover:text-white transition-colors duration-200"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/8 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-sans text-[10px] text-white/30 tracking-wider">
            © 2024 Laydastone. Tüm hakları saklıdır.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="font-sans text-[10px] text-white/30 hover:text-white/60 tracking-wider transition-colors duration-200">
              Gizlilik Politikası
            </a>
            <a href="#" className="font-sans text-[10px] text-white/30 hover:text-white/60 tracking-wider transition-colors duration-200">
              Kullanım Şartları
            </a>
            <a href="#" className="font-sans text-[10px] text-white/30 hover:text-white/60 tracking-wider transition-colors duration-200">
              KVKK
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
