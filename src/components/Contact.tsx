import { useState } from 'react';
import { Send, Mail, Phone, MapPin } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="iletisim" className="bg-[#EEEBE4] py-24 lg:py-36 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <div>
            <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-[#C9A96E] font-medium mb-4">
              İletişim
            </p>
            <h2 className="font-serif text-4xl lg:text-5xl text-[#2C2926] leading-tight mb-6">
              Projenizi
              <br />
              <em className="italic font-medium text-[#5E5550]">Birlikte Hayata Geçirelim</em>
            </h2>
            <div className="w-12 h-px bg-[#C9A96E] mb-8" />
            <p className="font-sans text-sm text-[#5E5550] leading-relaxed mb-10">
              Bir projeniz mi var? Mermer seçiminden kuruluma kadar uzman ekibimiz her adımda yanınızda. Ücretsiz danışmanlık için bize ulaşın.
            </p>

            <div className="space-y-5">
              <a href="mailto:info@laydastone.com" className="flex items-center gap-4 group">
                <div className="w-10 h-10 border border-[#C9A96E]/40 flex items-center justify-center group-hover:bg-[#C9A96E] group-hover:border-[#C9A96E] transition-all duration-300">
                  <Mail size={15} className="text-[#C9A96E] group-hover:text-white transition-colors duration-300" />
                </div>
                <span className="font-sans text-sm text-[#5E5550] group-hover:text-[#2C2926] transition-colors duration-200">
                  info@laydastone.com
                </span>
              </a>
              <a href="tel:+903120000001" className="flex items-center gap-4 group">
                <div className="w-10 h-10 border border-[#C9A96E]/40 flex items-center justify-center group-hover:bg-[#C9A96E] group-hover:border-[#C9A96E] transition-all duration-300">
                  <Phone size={15} className="text-[#C9A96E] group-hover:text-white transition-colors duration-300" />
                </div>
                <span className="font-sans text-sm text-[#5E5550] group-hover:text-[#2C2926] transition-colors duration-200">
                  +90 312 000 00 01
                </span>
              </a>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 border border-[#C9A96E]/40 flex items-center justify-center">
                  <MapPin size={15} className="text-[#C9A96E]" />
                </div>
                <span className="font-sans text-sm text-[#5E5550]">
                  Çankaya, Ankara, Türkiye
                </span>
              </div>
            </div>
          </div>

          <div>
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-16">
                <div className="w-16 h-16 border border-[#C9A96E] flex items-center justify-center mb-6">
                  <Send size={22} className="text-[#C9A96E]" />
                </div>
                <h3 className="font-serif text-2xl text-[#2C2926] mb-3">Mesajınız İletildi</h3>
                <p className="font-sans text-sm text-[#5E5550] leading-relaxed max-w-xs">
                  En kısa sürede sizinle iletişime geçeceğiz. Teşekkür ederiz.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', message: '' }); }}
                  className="mt-8 font-sans text-xs tracking-[0.2em] uppercase text-[#C9A96E] border border-[#C9A96E] px-8 py-3 hover:bg-[#C9A96E] hover:text-white transition-all duration-300"
                >
                  Yeni Mesaj
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-sans text-[9px] tracking-[0.3em] uppercase text-[#7C7269] mb-2">
                      Ad Soyad
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Adınız"
                      className="w-full bg-transparent border border-[#DDD9D0] px-4 py-3.5 font-sans text-sm text-[#2C2926] placeholder-[#B5B0A6] focus:outline-none focus:border-[#C9A96E] transition-colors duration-200"
                    />
                  </div>
                  <div>
                    <label className="block font-sans text-[9px] tracking-[0.3em] uppercase text-[#7C7269] mb-2">
                      E-posta
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="email@örnek.com"
                      className="w-full bg-transparent border border-[#DDD9D0] px-4 py-3.5 font-sans text-sm text-[#2C2926] placeholder-[#B5B0A6] focus:outline-none focus:border-[#C9A96E] transition-colors duration-200"
                    />
                  </div>
                </div>
                <div>
                  <label className="block font-sans text-[9px] tracking-[0.3em] uppercase text-[#7C7269] mb-2">
                    Telefon
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+90 5__ ___ __ __"
                    className="w-full bg-transparent border border-[#DDD9D0] px-4 py-3.5 font-sans text-sm text-[#2C2926] placeholder-[#B5B0A6] focus:outline-none focus:border-[#C9A96E] transition-colors duration-200"
                  />
                </div>
                <div>
                  <label className="block font-sans text-[9px] tracking-[0.3em] uppercase text-[#7C7269] mb-2">
                    Mesajınız
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Projeniz hakkında bilgi verin..."
                    className="w-full bg-transparent border border-[#DDD9D0] px-4 py-3.5 font-sans text-sm text-[#2C2926] placeholder-[#B5B0A6] focus:outline-none focus:border-[#C9A96E] transition-colors duration-200 resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full font-sans text-xs tracking-[0.25em] uppercase font-medium bg-[#2C2926] text-white py-4 hover:bg-[#C9A96E] transition-all duration-300 flex items-center justify-center gap-3 group"
                >
                  Mesaj Gönder
                  <Send size={13} className="group-hover:translate-x-1 transition-transform duration-300" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
