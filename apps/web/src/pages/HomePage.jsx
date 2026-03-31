import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, CheckCircle2, Search, TrendingUp, Megaphone, Key } from 'lucide-react';
import { Button } from '@/components/ui/button';
import LuxuryCard from '@/components/LuxuryCard';
import RegionCard from '@/components/RegionCard';
import ServiceCard from '@/components/ServiceCard';
import EmailSignupForm from '@/components/EmailSignupForm';
import { properties } from '@/data/properties';
const HomePage = () => {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);

  // Filter and sort featured properties
  const featuredProperties = properties.filter(p => p.featured).sort((a, b) => a.order - b.order);

  // Map properties to hero slides format
  const heroSlides = featuredProperties.map(p => ({
    id: p.id,
    image: p.image,
    title: p.title,
    subtitle: `${p.location} • ${p.type} • ${p.status}`,
    price: `${p.price} TL`,
    link: `/property/${p.id}`
  }));

  // Regions Data
  const regions = [{
    name: 'Urla',
    image: 'https://images.unsplash.com/photo-1505465474557-e7a3cac4ec59?w=600&h=800&fit=crop'
  }, {
    name: 'Güzelbahçe',
    image: 'https://images.unsplash.com/photo-1663928016052-2feab0bb62fd?w=600&h=800&fit=crop'
  }, {
    name: 'Seferihisar',
    image: 'https://images.unsplash.com/photo-1617950362707-648debd774e0?w=600&h=800&fit=crop'
  }, {
    name: 'Çeşme',
    image: 'https://images.unsplash.com/photo-1605989287045-4bb5808fe1f4?w=600&h=800&fit=crop'
  }];

  // Services Data
  const services = [{
    icon: Search,
    title: 'Danışmanlık',
    description: 'İhtiyaçlarınızı dinliyor, size en uygun mülkü veya alıcıyı bulmak için stratejik bir yol haritası çiziyoruz.'
  }, {
    icon: TrendingUp,
    title: 'Değerleme',
    description: 'Bölgesel pazar analizi ve uzmanlığımızla mülkünüzün en doğru ve rekabetçi piyasa değerini belirliyoruz.'
  }, {
    icon: Megaphone,
    title: 'Pazarlama',
    description: 'Profesyonel fotoğraf çekimi ve hedeflenmiş dijital kampanyalarla mülkünüzü doğru kitleye ulaştırıyoruz.'
  }, {
    icon: Key,
    title: 'Satış & Teslim',
    description: 'Hukuki süreçlerden tapu devrine kadar tüm işlemleri şeffaflıkla yönetiyor, anahtar teslimini sağlıyoruz.'
  }];

  // Slider Logic
  useEffect(() => {
    if (heroSlides.length === 0) return;
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);
  const nextSlide = () => setCurrentSlide(prev => (prev + 1) % heroSlides.length);
  const prevSlide = () => setCurrentSlide(prev => (prev - 1 + heroSlides.length) % heroSlides.length);
  const getPropertySpecs = p => {
    const specs = [];
    if (p.size) specs.push({
      label: 'Alan',
      value: `${p.size} m²`
    });
    if (p.landSize && !p.size) specs.push({
      label: 'Arsa',
      value: `${p.landSize} m²`
    });
    if (p.bedrooms) specs.push({
      label: 'Oda',
      value: p.bedrooms
    });
    if (p.bathrooms) specs.push({
      label: 'Banyo',
      value: p.bathrooms
    });
    return specs;
  };
  return <>
      <Helmet>
        <title>Barış Şengül | İzmir Yarımadası Lüks Gayrimenkul</title>
        <meta name="description" content="İzmir Yarımadası'nda butik gayrimenkul danışmanlığı. Urla, Çeşme, Güzelbahçe ve Seferihisar'da premium satılık villalar ve lüks mülkler." />
      </Helmet>

      {/* 1. HERO SLIDER */}
      <section className="relative h-[100dvh] min-h-[600px] overflow-hidden bg-secondary">
        {heroSlides.length > 0 && heroSlides.map((slide, index) => <div key={slide.id} className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}>
            <div className="absolute inset-0 bg-black/40 z-10" />
            <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
            
            <div className="absolute inset-0 z-20 flex flex-col justify-end pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
              <motion.div initial={{
            opacity: 0,
            y: 30
          }} animate={index === currentSlide ? {
            opacity: 1,
            y: 0
          } : {
            opacity: 0,
            y: 30
          }} transition={{
            duration: 0.8,
            delay: 0.2
          }} className="max-w-2xl">
                <span className="inline-block px-4 py-1 mb-4 border border-primary text-primary text-sm font-medium tracking-widest uppercase backdrop-blur-sm bg-black/20">
                  Öne Çıkan Mülk
                </span>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight" style={{
              fontFamily: 'Playfair Display, serif'
            }}>
                  {slide.title}
                </h2>
                <p className="text-lg md:text-xl text-white/90 mb-6 font-light">
                  {slide.subtitle}
                </p>
                <div className="flex flex-wrap items-center gap-6">
                  <span className="text-3xl font-bold text-primary" style={{
                fontFamily: 'Playfair Display, serif'
              }}>
                    {slide.price}
                  </span>
                  <Button onClick={() => navigate(slide.link)} className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg rounded-none">
                    Mülkü İncele
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>)}

        {/* Navigation Arrows */}
        {heroSlides.length > 1 && <>
            <div className="absolute inset-y-0 left-4 md:left-8 flex items-center z-30">
              <button onClick={prevSlide} className="w-12 h-12 flex items-center justify-center rounded-full bg-black/20 hover:bg-primary text-white backdrop-blur-md transition-all duration-300 border border-white/20 hover:border-primary" aria-label="Önceki">
                <ChevronLeft size={24} />
              </button>
            </div>
            <div className="absolute inset-y-0 right-4 md:right-8 flex items-center z-30">
              <button onClick={nextSlide} className="w-12 h-12 flex items-center justify-center rounded-full bg-black/20 hover:bg-primary text-white backdrop-blur-md transition-all duration-300 border border-white/20 hover:border-primary" aria-label="Sonraki">
                <ChevronRight size={24} />
              </button>
            </div>

            {/* Pagination Dots */}
            <div className="absolute bottom-12 left-0 right-0 flex justify-center gap-3 z-30">
              {heroSlides.map((_, index) => <button key={index} onClick={() => setCurrentSlide(index)} className={`h-2 transition-all duration-300 rounded-full ${index === currentSlide ? 'w-8 bg-primary' : 'w-2 bg-white/50 hover:bg-white/80'}`} aria-label={`Slayt ${index + 1}`} />)}
            </div>
          </>}
      </section>

      {/* 2. FEATURED LISTINGS */}
      <section className="luxury-spacing-xl bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.h2 initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4" style={{
            fontFamily: 'Playfair Display, serif'
          }}>
              İzmir Yarımadası'nda Premium Gayrimenkul Portföyü
            </motion.h2>
            <motion.p initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            delay: 0.1
          }} className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Özenle seçilmiş, yüksek standartlara sahip lüks mülklerimizi keşfedin.
            </motion.p>
          </div>

          <div className="luxury-grid">
            {featuredProperties.slice(0, 6).map((property, index) => <motion.div key={property.id} initial={{
            opacity: 0,
            y: 30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            delay: index * 0.1,
            duration: 0.5
          }}>
                <LuxuryCard image={property.image} price={`${property.price} TL`} propertyType={property.type} location={`${property.location}, İzmir`} specs={getPropertySpecs(property)} onViewDetails={() => navigate(`/property/${property.id}`)} />
              </motion.div>)}
          </div>
          
          <div className="mt-16 text-center">
            <Button variant="outline" size="lg" onClick={() => navigate('/listings')} className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-10 py-6 text-lg">
              Tüm Portföyü Görüntüle
            </Button>
          </div>
        </div>
      </section>

      {/* 3. REGION DISCOVERY */}
      <section className="luxury-spacing-xl bg-secondary text-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4" style={{
              fontFamily: 'Playfair Display, serif'
            }}>
                Urla Yarımadası'nı Keşfedin
              </h2>
              <p className="text-white/70 text-lg">
                Her biri kendine özgü karaktere, eşsiz doğaya ve yüksek yaşam standartlarına sahip dört özel bölge.
              </p>
            </div>
            <Button onClick={() => navigate('/izmir-peninsula')} className="bg-primary hover:bg-primary/90 text-primary-foreground shrink-0">
              Bölgeleri İncele
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {regions.map((region, index) => <motion.div key={index} initial={{
            opacity: 0,
            scale: 0.95
          }} whileInView={{
            opacity: 1,
            scale: 1
          }} viewport={{
            once: true
          }} transition={{
            delay: index * 0.1,
            duration: 0.5
          }}>
                <RegionCard backgroundImage={region.image} regionName={region.name} onExplore={() => navigate('/izmir-peninsula')} />
              </motion.div>)}
          </div>
        </div>
      </section>

      {/* 4. ABOUT SECTION */}
      <section className="luxury-spacing-xl bg-background overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            {/* Text Content (Left) */}
            <motion.div initial={{
            opacity: 0,
            x: -50
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.7
          }} className="lg:w-1/2 space-y-6">
              <div className="inline-block px-4 py-1 border border-primary/30 text-primary text-sm font-medium tracking-widest uppercase bg-primary/5 rounded-full mb-2">
                Hakkımda
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground" style={{
              fontFamily: 'Playfair Display, serif'
            }}>
                Barış Şengül
              </h2>
              <h3 className="text-xl text-primary font-medium" style={{
              fontFamily: 'Playfair Display, serif'
            }}>
                Gayrimenkulde doğru kararlar için danışılan isim.
              </h3>
              
              <div className="text-muted-foreground space-y-4 leading-relaxed">
                <p>
                  Uludağ Üniversitesi İktisat mezunu olarak başladığım profesyonel kariyerimde, Koç Holding, Vodafone Türkiye ve Turkcell gibi sektörün öncü kurumlarında yaklaşık 25 yıl satış ve yönetim deneyimi kazandım.
                </p>
                <p>
                  2023 yılından bu yana İzmir’de Keller Williams Orsa bünyesinde Gayrimenkul Danışmanı olarak, satılık ve kiralık konut, arsa, tarla ve ticari mülkleriniz için güvenilir, şeffaf ve sonuç odaklı hizmet sunuyorum.
                </p>
              </div>

              <ul className="space-y-3 pt-4">
                {['Kişiye Özel Butik Hizmet Anlayışı', 'Şeffaf ve Güvenilir Süreç Yönetimi', 'Geniş Yerel Ağ ve Pazar Hakimiyeti', 'Doğru Fiyatlandırma ve Etkin Pazarlama'].map((item, i) => <li key={i} className="flex items-center gap-3 text-foreground font-medium">
                    <CheckCircle2 className="text-primary shrink-0" size={20} />
                    <span>{item}</span>
                  </li>)}
              </ul>

              <div className="pt-6">
                <Button size="lg" onClick={() => navigate('/contact')} className="bg-secondary hover:bg-secondary/90 text-secondary-foreground px-8">
                  Benimle İletişime Geç
                </Button>
              </div>
            </motion.div>

            {/* Image (Right) */}
            <motion.div initial={{
            opacity: 0,
            x: 50
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.7
          }} className="lg:w-1/2 relative">
              <div className="absolute inset-0 bg-primary/10 transform translate-x-6 translate-y-6 rounded-2xl -z-10" />
              <img src="https://horizons-cdn.hostinger.com/b4e93715-718a-4d06-969e-ad391412e9a4/56edbe494650fc06d555fa0d1f7f7aa0.png" alt="Barış Şengül - Gayrimenkul Danışmanı" className="w-full h-auto rounded-2xl shadow-2xl object-cover aspect-[4/5]" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. PROFESSIONAL SERVICES */}
      <section className="luxury-spacing-xl bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.h2 initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4" style={{
            fontFamily: 'Playfair Display, serif'
          }}>
              Profesyonel Ekspertiz Hizmeti
            </motion.h2>
            <motion.p initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            delay: 0.1
          }} className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Mülk alım satım sürecinizi başından sonuna kadar güvenle ve profesyonellikle yönetiyoruz.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => <motion.div key={index} initial={{
            opacity: 0,
            y: 30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            delay: index * 0.1,
            duration: 0.5
          }}>
                <ServiceCard stepNumber={index + 1} icon={service.icon} title={service.title} description={service.description} />
              </motion.div>)}
          </div>
        </div>
      </section>

      {/* 6. STATISTICS */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 divide-y md:divide-y-0 md:divide-x divide-primary-foreground/20 text-center">
            <motion.div initial={{
            opacity: 0,
            scale: 0.9
          }} whileInView={{
            opacity: 1,
            scale: 1
          }} viewport={{
            once: true
          }} className="pt-8 md:pt-0">
              <div className="text-5xl md:text-6xl font-bold mb-2" style={{
              fontFamily: 'Playfair Display, serif'
            }}>500+</div>
              <div className="text-lg font-medium tracking-wider uppercase opacity-90">Satılan Mülk</div>
            </motion.div>
            <motion.div initial={{
            opacity: 0,
            scale: 0.9
          }} whileInView={{
            opacity: 1,
            scale: 1
          }} viewport={{
            once: true
          }} transition={{
            delay: 0.1
          }} className="pt-8 md:pt-0">
              <div className="text-5xl md:text-6xl font-bold mb-2" style={{
              fontFamily: 'Playfair Display, serif'
            }}>150+</div>
              <div className="text-lg font-medium tracking-wider uppercase opacity-90">Mutlu Müşteri</div>
            </motion.div>
            <motion.div initial={{
            opacity: 0,
            scale: 0.9
          }} whileInView={{
            opacity: 1,
            scale: 1
          }} viewport={{
            once: true
          }} transition={{
            delay: 0.2
          }} className="pt-8 md:pt-0">
              <div className="text-5xl md:text-6xl font-bold mb-2" style={{
              fontFamily: 'Playfair Display, serif'
            }}>15+</div>
              <div className="text-lg font-medium tracking-wider uppercase opacity-90">Yıl Deneyim</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 7. CTA SECTION */}
      <section id="valuation-cta" className="luxury-spacing-xl bg-secondary text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.h2 initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6" style={{
          fontFamily: 'Playfair Display, serif'
        }}>
            Mülkünüzün Değerini Öğrenin
          </motion.h2>
          <motion.p initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          delay: 0.1
        }} className="text-lg text-white/80 mb-10 max-w-2xl mx-auto">
            İzmir Yarımadası'ndaki mülkünüz için ücretsiz ve profesyonel değerleme raporu almak için email adresinizi bırakın.
          </motion.p>
          
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          delay: 0.2
        }} className="mb-12">
            <EmailSignupForm />
          </motion.div>

          <motion.div initial={{
          opacity: 0
        }} whileInView={{
          opacity: 1
        }} viewport={{
          once: true
        }} transition={{
          delay: 0.4
        }} className="flex flex-col sm:flex-row items-center justify-center gap-6 text-white/90">
            <span className="text-sm uppercase tracking-widest">Veya doğrudan ulaşın:</span>
            <a href="https://wa.me/905332109731" target="_blank" rel="noopener noreferrer" className="text-2xl font-bold text-primary hover:text-primary/80 transition-colors" style={{
            fontFamily: 'Playfair Display, serif'
          }}>
              +90 533 210 97 31
            </a>
          </motion.div>
        </div>
      </section>
    </>;
};
export default HomePage;