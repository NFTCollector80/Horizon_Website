import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Shield, MapPin, TrendingUp, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
const AboutPage = () => {
  const principles = [{
    icon: Shield,
    title: 'Şeffaflık',
    description: 'Her aşamada açık ve dürüst iletişim. Tüm süreçlerde tam şeffaflık ile çalışıyorum.'
  }, {
    icon: MapPin,
    title: 'Yerel Uzmanlık',
    description: 'İzmir Yarımadası\'nın her köşesini bilen, bölgesel pazar dinamiklerini yakından takip eden deneyim.'
  }, {
    icon: TrendingUp,
    title: 'Doğru Fiyatlandırma',
    description: 'Piyasa analizleri ve yerel bilgi birikimiyle, mülkünüzün gerçek değerini belirliyorum.'
  }, {
    icon: Users,
    title: 'Tam Hizmet Rehberliği',
    description: 'İlk görüşmeden tapuya kadar tüm süreçte yanınızdayım. Hukuki ve finansal konularda destek.'
  }];
  return <>
      <Helmet>
        <title>Hakkımda - Barış Şengül Gayrimenkul</title>
        <meta name="description" content="Barış Şengül - İzmir Yarımadası'nda butik gayrimenkul danışmanı. Urla, Güzelbahçe, Seferihisar ve Çeşme'de yerel uzmanlık ve şeffaf hizmet." />
      </Helmet>

      {/* Hero Section */}
      <section className="luxury-spacing bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.6
        }} className="text-4xl md:text-5xl font-bold text-foreground mb-6" style={{
          fontFamily: 'Playfair Display, serif',
          letterSpacing: '-0.02em'
        }}>
            Barış Şengül - Gayrimenkulde pusulanız: doğru analiz, net sonuç.
          </motion.h1>
        </div>
      </section>

      {/* About Content */}
      <section className="luxury-spacing-lg bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.6,
          delay: 0.1
        }} className="space-y-6 text-base md:text-lg text-muted-foreground leading-relaxed">
            <p>
              Ankara doğumluyum. Evli ve iki çocuk babasıyım. 1998 yılında Uludağ Üniversitesi İktisat Bölümü’nden mezun oldum ve kariyerime finans ve satış alanlarında adım attım. İyi derecede İngilizce bilmekteyim.

Profesyonel iş hayatım boyunca Koç Holding bünyesindeki Koç Sistem ve Koç.net, ardından Vodafone Türkiye ve Turkcell gibi Türkiye’nin önde gelen kurumlarında satış, kanal yönetimi ve iş geliştirme alanlarında 25 yılı aşkın deneyim edindim. Bu süreçte farklı segmentlerde müşteri ihtiyaçlarını doğru analiz etme, çözüm üretme ve sürdürülebilir ilişkiler kurma konusunda güçlü bir uzmanlık geliştirdim.
            </p>
            <p>
              2023 yılından itibaren İzmir’de Keller Williams çatısı altında Gayrimenkul Danışmanı olarak kariyerime devam ediyorum. Gayrimenkul süreçlerinin her aşamasında; doğru fiyatlama, etkili pazarlama ve güvenilir danışmanlık yaklaşımıyla müşterilerime maksimum fayda sağlamayı hedefliyorum.
            </p>
            <p>
              Bugün;

Konut, arsa, tarla ve ticari gayrimenkullerinizin satış ve kiralama süreçlerinde,
Bölge analizi ve doğru değerleme çalışmalarında,
Yatırım odaklı gayrimenkul fırsatlarının değerlendirilmesinde

profesyonel ve sonuç odaklı hizmet sunuyorum.
            </p>
            <p>
              Ayrıca Keller Williams bünyesinde:

2025 yılında Lider Danışman kadrosunda büyümeden sorumlu takım üyesi,
2026 yılında eğitimden sorumlu takım üyesi ve bölge müdürlüğü onaylı eğitmen olarak görev almaktayım.

Gayrimenkulde güven, doğru bilgi ve güçlü iletişimle fark yaratmayı önceliğim olarak görüyorum.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Principles Section */}
      <section className="luxury-spacing-lg bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" style={{
            fontFamily: 'Playfair Display, serif'
          }}>
              Çalışma Prensipleri
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Her müşteriye özel, güvenilir ve profesyonel hizmet anlayışı
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {principles.map((principle, index) => <motion.div key={index} initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.5,
            delay: index * 0.1
          }}>
                <Card className="luxury-card h-full">
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-accent/10 rounded-xl">
                        <principle.icon className="text-accent" size={32} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-foreground mb-3" style={{
                      fontFamily: 'Playfair Display, serif'
                    }}>
                          {principle.title}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">
                          {principle.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>)}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="luxury-spacing-lg bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.6
        }}>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6" style={{
            fontFamily: 'Playfair Display, serif'
          }}>
              Hayalinizdeki Mülkü Birlikte Bulalım
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-prose mx-auto">
              İzmir Yarımadası'nda gayrimenkul arayışınızda size rehberlik etmek için buradayım. Hemen iletişime geçin, birlikte doğru mülkü bulalım.
            </p>
            <Link to="/contact">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white active:scale-95">
                Benimle İletişime Geç
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </>;
};
export default AboutPage;