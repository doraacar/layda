import { MapPin, Phone, Clock } from 'lucide-react';

const stores = [
  {
    city: 'Ankara',
    address: 'Çankaya, Tunalı Hilmi Cad. No:42',
    phone: '+90 312 000 00 01',
    hours: 'Pzt–Cmt 09:00–19:00',
  },
  {
    city: 'İstanbul',
    address: 'Beşiktaş, Barbaros Bulvarı No:88',
    phone: '+90 212 000 00 02',
    hours: 'Pzt–Cmt 10:00–20:00',
  },
  {
    city: 'İzmir',
    address: 'Konak, Kıbrıs Şehitleri Cad. No:15',
    phone: '+90 232 000 00 03',
    hours: 'Pzt–Cmt 09:30–18:30',
  },
];

export default function Stores() {
  return (
    <section id="magazalar" className="bg-[#2C2926] py-24 lg:py-32 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-[#C9A96E] font-medium mb-4">
            Mağazalarımız
          </p>
          <h2 className="font-serif text-4xl lg:text-5xl text-white">
            Bizi Ziyaret Edin
          </h2>
          <div className="w-12 h-px bg-[#C9A96E] mx-auto mt-8" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stores.map((store, i) => (
            <div key={i} className="group border border-white/10 hover:border-[#C9A96E]/50 transition-colors duration-500 p-8 lg:p-10">
              <div className="w-8 h-px bg-[#C9A96E] mb-6" />
              <h3 className="font-serif text-3xl text-white mb-6">{store.city}</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin size={13} className="text-[#C9A96E] mt-0.5 shrink-0" />
                  <p className="font-sans text-xs text-white/60 leading-relaxed">{store.address}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={13} className="text-[#C9A96E] shrink-0" />
                  <p className="font-sans text-xs text-white/60">{store.phone}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Clock size={13} className="text-[#C9A96E] shrink-0" />
                  <p className="font-sans text-xs text-white/60">{store.hours}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
