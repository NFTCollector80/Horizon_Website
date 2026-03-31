import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Mail, Phone, MessageCircle, Instagram, Facebook, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent } from '@/components/ui/card';
import { toast } from 'sonner';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
    subscribe: false
  });

  const handleSubmit = e => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.email || !formData.message) {
      toast.error('Lütfen tüm alanları doldurun');
      return;
    }
    const contacts = JSON.parse(localStorage.getItem('contacts') || '[]');
    contacts.push({
      ...formData,
      date: new Date().toISOString()
    });
    localStorage.setItem('contacts', JSON.stringify(contacts));
    if (formData.subscribe) {
      const subscribers = JSON.parse(localStorage.getItem('subscribers') || '[]');
      subscribers.push({
        name: formData.name,
        email: formData.email,
        date: new Date().toISOString()
      });
      localStorage.setItem('subscribers', JSON.stringify(subscribers));
    }
    toast('Mesajınız alındı. En kısa sürede size dönüş yapacağız');
    setFormData({
      name: '',
      phone: '',
      email: '',
      message: '',
      subscribe: false
    });
  };

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleCheckboxChange = checked => {
    setFormData({
      ...formData,
      subscribe: checked
    });
  };

  return (
    <>
      <Helmet>
        <title>İletişim - Barış Şengül Gayrimenkul</title>
        <meta name="description" content="Barış Şengül ile iletişime geçin. İzmir Yarımadası'nda gayrimenkul danışmanlığı için telefon, email veya WhatsApp ile ulaşın." />
      </Helmet>

      {/* Hero Section */}
      <section className="luxury-spacing bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.6 }} 
            className="text-4xl md:text-5xl font-bold text-foreground mb-6" 
            style={{ fontFamily: 'Playfair Display, serif', letterSpacing: '-0.02em' }}
          >
            İletişim
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.6, delay: 0.1 }} 
            className="text-lg text-muted-foreground leading-relaxed max-w-prose mx-auto"
          >
            İzmir Yarımadası'nda gayrimenkul arayışınızda size yardımcı olmak için buradayım. Sorularınız, mülk talepleri veya danışmanlık için benimle iletişime geçebilirsiniz.
          </motion.p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="luxury-spacing-lg bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }} 
              animate={{ opacity: 1, x: 0 }} 
              transition={{ duration: 0.6 }}
            >
              <Card className="luxury-card">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold text-foreground mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
                    Mesaj Gönderin
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <Input type="text" name="name" placeholder="Adınız" value={formData.name} onChange={handleChange} className="bg-background text-foreground" />
                    </div>
                    <div>
                      <Input type="tel" name="phone" placeholder="Telefon" value={formData.phone} onChange={handleChange} className="bg-background text-foreground" />
                    </div>
                    <div>
                      <Input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} className="bg-background text-foreground" />
                    </div>
                    <div>
                      <Textarea name="message" placeholder="Mesajınız" rows={5} value={formData.message} onChange={handleChange} className="bg-background text-foreground" />
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="subscribe" checked={formData.subscribe} onCheckedChange={handleCheckboxChange} />
                      <label htmlFor="subscribe" className="text-sm text-muted-foreground cursor-pointer">
                        Yeni listeler hakkında email almak istiyorum
                      </label>
                    </div>
                    <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground active:scale-95">
                      Gönder
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            {/* Contact Information */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }} 
              animate={{ opacity: 1, x: 0 }} 
              transition={{ duration: 0.6, delay: 0.1 }} 
              className="space-y-8"
            >
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
                  İletişim Bilgileri
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Size en uygun iletişim kanalını seçerek benimle iletişime geçebilirsiniz. Tüm sorularınızı yanıtlamak ve size yardımcı olmak için buradayım.
                </p>
              </div>

              <div className="space-y-6">
                <Card className="luxury-card">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-primary/10 rounded-xl">
                        <Phone className="text-primary" size={24} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-2">Telefon</h3>
                        <a href="tel:+905332109731" className="text-muted-foreground hover:text-primary transition-colors duration-200">
                          +90 533 210 97 31
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="luxury-card">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-primary/10 rounded-xl">
                        <MessageCircle className="text-primary" size={24} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-2">WhatsApp</h3>
                        <a href="https://wa.me/905332109731" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors duration-200">
                          +90 533 210 97 31
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="luxury-card">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-primary/10 rounded-xl">
                        <Mail className="text-primary" size={24} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-2">Email</h3>
                        <a href="mailto:info@barissengul.com" className="text-muted-foreground hover:text-primary transition-colors duration-200">
                          info@barissengul.com
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Social Media Section */}
                <Card className="luxury-card">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-foreground mb-4">Sosyal Medya</h3>
                    <div className="flex gap-4">
                      <a 
                        href="https://instagram.com/kw.baris.sengul" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="p-3 bg-muted rounded-xl text-muted-foreground hover:bg-[#C4A47C] hover:text-[#1A1A1A] transition-all duration-300"
                        aria-label="Instagram"
                      >
                        <Instagram size={24} />
                      </a>
                      <a 
                        href="https://facebook.com/kw.baris.sengul" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="p-3 bg-muted rounded-xl text-muted-foreground hover:bg-[#C4A47C] hover:text-[#1A1A1A] transition-all duration-300"
                        aria-label="Facebook"
                      >
                        <Facebook size={24} />
                      </a>
                      <a 
                        href="https://www.linkedin.com/in/baris-sengul" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="p-3 bg-muted rounded-xl text-muted-foreground hover:bg-[#C4A47C] hover:text-[#1A1A1A] transition-all duration-300"
                        aria-label="LinkedIn"
                      >
                        <Linkedin size={24} />
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactPage;