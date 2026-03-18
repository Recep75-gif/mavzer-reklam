import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, Instagram, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

const portfolioItems = [
  "Meşhur Dönerci Yunus Usta",
  "Tadında Türk Mutfağı",
  "Araç Giydirme Projesi",
  "Dijital Baskı Uygulaması",
  "Kutu Harf Tabela",
  "Kurumsal Cephe Giydirme",
];

const services = [
  {
    title: "Kutu Harf Tabela",
    description:
      "Işıklı ve ışıksız kutu harf tabela çözümleri ile işletmenize güçlü bir görünüm kazandırıyoruz.",
  },
  {
    title: "Dijital Baskı",
    description:
      "Branda, vinil, folyo, afiş ve büyük ebatlı baskı uygulamalarında kaliteli üretim sağlıyoruz.",
  },
  {
    title: "Araç Giydirme",
    description:
      "Ticari araçlar için dikkat çeken, dayanıklı ve profesyonel araç kaplama çözümleri sunuyoruz.",
  },
];

export default function AdvertisingAgencyWebsite() {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* SEO Meta Alanı notu: gerçek yayında title, description ve schema eklenecek */}

      {/* Hero */}
      <section className="bg-black text-white py-20 px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-bold mb-6"
        >
          Mavzer Reklam
        </motion.h1>

        <p className="max-w-2xl mx-auto text-lg opacity-90">
          İstanbul Esenyurt&apos;ta profesyonel tabela, dijital baskı ve reklam
          hizmetleri.
        </p>

        <div className="mt-8">
          <a
            href="https://wa.me/905539253475"
            target="_blank"
            rel="noreferrer"
          >
            <Button className="text-lg px-8 py-6">Teklif Al</Button>
          </a>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-4">Hizmetlerimiz</h2>
        <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
          Mavzer Reklam, Esenyurt tabela, dijital baskı, araç giydirme ve
          kurumsal reklam çözümlerinde profesyonel hizmet sunar.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service) => (
            <Card key={service.title} className="rounded-2xl shadow-md">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                <p>{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Portfolio */}
      <section className="bg-gray-100 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Projelerimiz</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {portfolioItems.map((item) => (
              <div
                key={item}
                className="bg-white rounded-2xl h-48 shadow-md flex items-center justify-center text-center p-4 font-medium"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram */}
      <section className="bg-gray-100 py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Instagram className="w-7 h-7" />
            <h2 className="text-3xl font-bold">Instagram</h2>
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Son çalışmalarımızı Instagram hesabımızdan takip edebilirsiniz.
            Yayına alınırken Instagram akışı otomatik olarak siteye
            bağlanacaktır.
          </p>
          <a
            href="https://www.instagram.com/mavzerreklam/"
            target="_blank"
            rel="noreferrer"
          >
            <Button className="px-8 py-6 text-lg">
              Instagram Sayfamızı Ziyaret Et
            </Button>
          </a>
        </div>
      </section>

      {/* Contact */}
      <section className="py-20 px-6 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-10">İletişim</h2>

        <div className="grid md:grid-cols-3 gap-6 text-center mb-10">
          <div>
            <Phone className="mx-auto mb-2" />
            <p>0553 925 34 75</p>
          </div>

          <div>
            <a
              href="https://wa.me/905539253475"
              target="_blank"
              rel="noreferrer"
              className="block"
            >
              <p className="font-semibold">WhatsApp ile Mesaj Gönder</p>
              <p>0553 925 34 75</p>
            </a>
          </div>

          <div>
            <a
              href="https://www.instagram.com/mavzerreklam/"
              target="_blank"
              rel="noreferrer"
              className="block"
            >
              <p className="font-semibold">Instagram</p>
              <p>@mavzerreklam</p>
            </a>
          </div>
        </div>

        <div className="mb-10">
          <iframe
            title="Mavzer Reklam Konum"
            src="https://www.google.com/maps?q=Pınar%20Mahallesi%20Sönmez%20Caddesi%20No:169%20Esenyurt%20İstanbul&output=embed"
            width="100%"
            height="350"
            className="rounded-2xl shadow-md"
            loading="lazy"
          />
        </div>

        <div className="text-center">
          <a
            href="https://wa.me/905539253475"
            target="_blank"
            rel="noreferrer"
          >
            <Button className="px-8 py-6 text-lg">WhatsApp ile Teklif Al</Button>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white text-center py-6">
        <p>© 2026 Mavzer Reklam - Tüm hakları saklıdır</p>
      </footer>

      <a
        href="https://wa.me/905539253475"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 text-white rounded-full shadow-xl p-4 hover:scale-105 transition-transform"
        aria-label="WhatsApp ile iletişime geç"
      >
        <MessageCircle className="w-7 h-7" />
      </a>
    </div>
  );
}
