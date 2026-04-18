import { ArrowRight } from 'lucide-react';

const products = [
  {
    id: 1,
    name: 'Carrara Sehpa',
    material: 'Beyaz Carrara Mermeri',
    price: 'Fiyat İçin İletişime Geçin',
  },
  {
    id: 2,
    name: 'Nero Marquina Konsol',
    material: 'Siyah Marquina Mermeri',
    price: 'Fiyat İçin İletişime Geçin',
  },
  {
    id: 3,
    name: 'Travertin Vazo',
    material: 'Klasik Travertin',
    price: 'Fiyat İçin İletişime Geçin',
  },
  {
    id: 4,
    name: 'Oniks Banyo Tezgahı',
    material: 'Yeşil Oniks',
    price: 'Fiyat İçin İletişime Geçin',
  },
];

export default function FeaturedProducts() {
  return (
    <section className="bg-[#F8F6F2] py-24 lg:py-32 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
          <div>
            <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-[#C9A96E] font-medium mb-3">
              Öne Çıkan Ürünler
            </p>
            <h2 className="font-serif text-4xl lg:text-5xl text-[#2C2926]">
              Editörün Seçimi
            </h2>
          </div>
          <a
            href="#koleksiyonlar"
            className="inline-flex items-center gap-2 font-sans text-xs tracking-[0.2em] uppercase text-[#5E5550] hover:text-[#C9A96E] transition-colors duration-300 mt-6 md:mt-0 group"
          >
            Tümünü Gör
            <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform duration-300" />
          </a>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {products.map((product) => (
            <div key={product.id} className="group cursor-pointer border border-[#DDD9D0] hover:border-[#C9A96E] transition-colors duration-300 p-6 lg:p-8">
              <div className="w-10 h-px bg-[#C9A96E] mb-6" />
              <p className="font-sans text-[9px] tracking-[0.25em] uppercase text-[#9A9087] mb-2">
                {product.material}
              </p>
              <h3 className="font-serif text-base lg:text-lg text-[#2C2926] group-hover:text-[#5E5550] transition-colors duration-200 mb-4 leading-snug">
                {product.name}
              </h3>
              <p className="font-sans text-xs text-[#C9A96E] tracking-wide">
                {product.price}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
