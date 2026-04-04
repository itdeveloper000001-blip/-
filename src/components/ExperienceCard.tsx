import { motion } from 'motion/react';
import { ICONS } from '../constants';

interface ExperienceCardProps {
  key?: string | number;
  experience: {
    title: string;
    location: string;
    duration: string;
    category: string;
    price: number;
    rating: number;
    image: string;
    badge: string;
  };
}

export default function ExperienceCard({ experience }: ExperienceCardProps) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="min-w-[340px] md:min-w-[400px] snap-start group cursor-pointer"
    >
      <div className="relative aspect-[4/5] rounded-2xl overflow-hidden mb-5 shadow-sm">
        <motion.img 
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.6 }}
          className="w-full h-full object-cover" 
          src={experience.image} 
          alt={experience.title}
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 right-4 bg-emerald-500/90 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">
          {experience.badge}
        </div>
      </div>
      
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-headline font-bold text-xl text-on-surface group-hover:text-primary transition-colors">
          {experience.title}
        </h3>
        <div className="flex items-center gap-1">
          <ICONS.Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
          <span className="text-sm font-bold">{experience.rating.toFixed(1)}</span>
        </div>
      </div>
      
      <p className="text-on-surface-variant text-sm mb-4">
        {experience.location} • {experience.duration} • {experience.category}
      </p>
      
      <div className="flex items-center justify-between">
        <span className="text-2xl font-extrabold text-on-surface">
          ${experience.price}
          <span className="text-sm font-medium text-on-surface-variant"> / person</span>
        </span>
        <button className="text-primary font-bold text-sm underline-offset-4 hover:underline">
          Quick Book
        </button>
      </div>
    </motion.div>
  );
}
