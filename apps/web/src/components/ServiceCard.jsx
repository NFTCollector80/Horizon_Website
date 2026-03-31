import React from 'react';

const ServiceCard = ({ icon: Icon, stepNumber, title, description }) => {
  return (
    <div className="relative p-8 bg-card rounded-lg border border-border/50 hover:border-primary/30 hover:shadow-xl transition-all duration-300 group">
      <div className="absolute -top-4 -right-4 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-lg shadow-lg transform group-hover:scale-110 transition-transform duration-300" style={{ fontFamily: 'Playfair Display, serif' }}>
        {stepNumber}
      </div>
      
      <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300">
        <Icon size={28} className="text-primary" />
      </div>
      
      <h3 className="text-xl font-bold text-foreground mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
        {title}
      </h3>
      
      <p className="text-muted-foreground text-sm leading-relaxed">
        {description}
      </p>
    </div>
  );
};

export default ServiceCard;