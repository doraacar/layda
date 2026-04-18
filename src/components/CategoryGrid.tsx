import { ArrowRight } from 'lucide-react';

const categories = [
  {
    id: 1,
    title: 'Mermer Masalar',
    subtitle: 'Sehpa, Yemek & Çalışma',
    description:
      'Kalın Carrara ve Marquina mermerlerinden üretilen masalarımız, her mekânda zamansız bir zarafet sunar.',
    image: '/masa.webp',
    tag: 'En Çok Tercih Edilen',
    href: '#koleksiyonlar',
  },
  {
    id: 2,
    title: 'Mutfak & Banyo',
    subtitle: 'Tezgah, Lavabo & Duvar',
    description:
      'Mutfak tezgahlarından banyo lavabolarına kadar her yüzeyde mermerin saf güzelliğini yaşayın.',
    image: '/mutfak.webp',
    tag: 'Öne Çıkan',
    href: '#koleksiyonlar',
  },
  {
    id: 3,
    title: 'Aksesuar',
    subtitle: 'Dekoratif Objeler & Detaylar',
    description:
      'Mumluklar, vazolar ve dekoratif objelerle yaşam alanlarınıza mermerin inceliğini katın.',
    image: '/akse.webp',
    tag: 'Yeni Koleksiyon',
    href: '#koleksiyonlar',
  },
];

export default function CategoryGrid() {
  return (
    <section id="koleksiyonlar" className="bg-[#F8F6F2] py-24 lg:py-36 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 lg:mb-24">
          <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-[#C9A96E] font-medium mb-4">
            Koleksiyonlarımız
          </p>
          <h2 className="font-serif text-4xl lg:text-5xl xl:text-6xl text-[#2C2926] leading-tight">
            Her Mekân İçin
            <br />
            <em className="italic font-medium text-[#5E5550]">Seçkin Tasarımlar</em>
          </h2>
          <div className="w-12 h-px bg-[#C9A96E] mx-auto mt-8" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {categories.map((cat, i) => (
            <a
              key={cat.id}
              href={cat.href}
              className="group relative overflow-hidden block cursor-pointer"
              style={{ animationDelay: `${i * 150}ms` }}
            >
              <div className="relative overflow-hidden aspect-[3/4]">
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent transition-opacity duration-300 group-hover:opacity-90" />

                <div className="absolute top-5 left-5">
                  <span className="font-sans text-[9px] tracking-[0.25em] uppercase text-[#C9A96E] bg-black/40 backdrop-blur-sm px-3 py-1.5">
                    {cat.tag}
                  </span>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-7 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <p className="font-sans text-[9px] tracking-[0.3em] uppercase text-[#C9A96E] font-medium mb-1">
                    {cat.subtitle}
                  </p>
                  <h3 className="font-serif text-2xl lg:text-3xl text-white mb-3 leading-tight">
                    {cat.title}
                  </h3>
                  <p className="font-sans text-xs text-white/70 leading-relaxed max-h-0 overflow-hidden group-hover:max-h-20 transition-all duration-500">
                    {cat.description}
                  </p>
                  <div className="flex items-center gap-2 mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                    <span className="font-sans text-[10px] tracking-[0.25em] uppercase text-white font-medium">
                      İncele
                    </span>
                    <ArrowRight size={14} className="text-[#C9A96E]" />
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="text-center mt-14">
          <a
            href="#koleksiyonlar"
            className="inline-flex items-center gap-3 font-sans text-xs tracking-[0.25em] uppercase font-medium text-[#2C2926] border border-[#2C2926] px-10 py-4 hover:bg-[#2C2926] hover:text-white transition-all duration-300 group"
          >
            Tüm Koleksiyonu Gör
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
          </a>
        </div>
      </div>
    </section>
  );
}
