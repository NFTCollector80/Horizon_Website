import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const EmailSignupForm = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!email) {
      toast.error('Lütfen geçerli bir email adresi girin.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error('Lütfen geçerli bir email adresi formatı girin.');
      return;
    }

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      const subscribers = JSON.parse(localStorage.getItem('valuation_requests') || '[]');
      subscribers.push({ email, date: new Date().toISOString() });
      localStorage.setItem('valuation_requests', JSON.stringify(subscribers));

      toast.success('Teşekkür ederiz! Kısa sürede sizinle iletişime geçeceğiz.');
      setEmail('');
      setIsLoading(false);
    }, 800);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full max-w-md mx-auto">
      <Input
        type="email"
        placeholder="Email adresiniz"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="bg-white/90 border-white/20 text-foreground placeholder:text-muted-foreground focus-visible:ring-white h-12"
        disabled={isLoading}
      />
      <Button 
        type="submit" 
        className="bg-secondary hover:bg-secondary/90 text-secondary-foreground h-12 px-8 font-medium tracking-wide"
        disabled={isLoading}
      >
        {isLoading ? 'Gönderiliyor...' : 'Gönder'}
      </Button>
    </form>
  );
};

export default EmailSignupForm;