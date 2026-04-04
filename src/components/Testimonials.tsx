import { ICONS, TESTIMONIALS } from '../constants';

export default function Testimonials() {
  return (
    <section className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-8">
        <h2 className="font-headline font-extrabold text-4xl text-on-surface text-center mb-16">Voice of the Highlands</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {TESTIMONIALS.map((testimonial) => (
            <div key={testimonial.id} className="bg-surface-container-lowest p-10 rounded-3xl editorial-shadow relative overflow-hidden">
              <ICONS.Quote className="text-emerald-50 w-32 h-32 absolute -top-4 -right-4 select-none opacity-50" />
              
              <p className="text-xl italic text-on-surface leading-relaxed mb-8 relative z-10">
                {testimonial.text}
              </p>
              
              <div className="flex items-center gap-4 relative z-10">
                <img 
                  className="w-14 h-14 rounded-full object-cover shadow-sm" 
                  src={testimonial.image} 
                  alt={testimonial.author}
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h5 className="font-bold text-on-surface">{testimonial.author}</h5>
                  <p className="text-sm text-on-surface-variant font-medium">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
