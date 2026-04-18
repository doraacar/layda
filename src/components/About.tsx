import { CheckCircle, Gem, Hammer, Leaf } from 'lucide-react';

const values = [
  {
    icon: Gem,
    title: 'Saf Kalite',
    text: 'Yalnızca A-sınıfı, sertifikalı doğal taşlarla çalışıyoruz.',
  },
  {
    icon: Hammer,
    title: 'El İşçiliği',
    text: 'Ustalarımız her parçayı el yordamıyla şekillendirir.',
  },
  {
    icon: Leaf,
    title: 'Sürdürülebilirlik',
    text: 'Ocaklardan tasarıma çevre dostu üretim süreciyle.',
  },
  {
    icon: CheckCircle,
    title: 'Ömür Boyu Garanti',
    text: 'Ürettiğimiz her ürünün arkında duruyoruz.',
  },
];

export default function About() {
  return (
    <section id="hakkimizda" className="bg-[#EEEBE4] py-24 lg:py-36 px-6 lg:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="relative">
            <div className="relative z-10">
              <img
                src="/story.webp"
                alt="Laydastone atölyesi"
                className="w-full h-[520px] lg:h-[620px] object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -top-6 -left-6 w-28 h-28 border border-[#C9A96E] opacity-40 z-0" />
          </div>

          <div>
            <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-[#C9A96E] font-medium mb-4">
              Hikayemiz
            </p>
            <h2 className="font-serif text-4xl lg:text-5xl text-[#2C2926] leading-tight mb-6">
              Taşın İçindeki
              <br />
              <em className="italic font-medium text-[#5E5550]">Güzelliği Ortaya Çıkarıyoruz</em>
            </h2>
            <div className="w-12 h-px bg-[#C9A96E] mb-8" />

            <p className="font-sans text-sm text-[#5E5550] leading-[1.9] mb-6">
              Laydastone, 1999 yılında Ankara'da doğal taş ve mermer işleme tutkusuyla kuruldu. Çeyrek asrı aşan deneyimimizle Türkiye'nin en prestijli konutlarından uluslararası otellere kadar yüzlerce projeye imzamızı attık.
            </p>
            <p className="font-sans text-sm text-[#5E5550] leading-[1.9] mb-10">
              Her bir mermer levhası, doğanın milyonlarca yıl boyunca yarattığı benzersiz bir eserdir. Görevimiz bu eserleri en ince detayına kadar işleyerek yaşam alanlarınıza taşımak — ve her parçanın kendi özgün hikâyesini anlatmasına izin vermektir.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {values.map((val, i) => {
                const Icon = val.icon;
                return (
                  <div key={i} className="flex gap-4 items-start group">
                    <div className="shrink-0 w-10 h-10 flex items-center justify-center border border-[#C9A96E]/40 group-hover:border-[#C9A96E] group-hover:bg-[#C9A96E]/10 transition-all duration-300">
                      <Icon size={16} className="text-[#C9A96E]" />
                    </div>
                    <div>
                      <p className="font-sans text-xs font-semibold tracking-wide text-[#2C2926] mb-1">
                        {val.title}
                      </p>
                      <p className="font-sans text-xs text-[#7C7269] leading-relaxed">
                        {val.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
