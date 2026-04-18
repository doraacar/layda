const stats = [
  { value: '25+', label: 'Yıllık Deneyim' },
  { value: '500+', label: 'Tamamlanan Proje' },
  { value: '30+', label: 'Mermer Çeşidi' },
  { value: '12', label: 'Ülkeye İhracat' },
];

export default function MarbleBanner() {
  return (
    <section className="relative bg-[#2C2926] py-20 px-6 overflow-hidden">
      <div
        className="absolute inset-0 opacity-8"
        style={{
          backgroundImage:
            'url(/story.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          mixBlendMode: 'overlay',
          opacity: 0.12,
        }}
      />

      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-[#C9A96E] font-medium mb-3">
            Rakamlarla Laydastone
          </p>
          <h2 className="font-serif text-3xl lg:text-4xl text-white">
            Güvenilir Bir Miras
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="text-center group"
            >
              <div className="relative inline-block">
                <span className="font-serif text-5xl lg:text-6xl font-semibold text-white">
                  {stat.value}
                </span>
                <span className="absolute -top-1 -right-3 w-1.5 h-1.5 rounded-full bg-[#C9A96E]" />
              </div>
              <p className="font-sans text-xs tracking-[0.2em] uppercase text-white/50 mt-3 font-light">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
