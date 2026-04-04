import { ICONS } from '../constants';

const STEPS = [
  {
    icon: ICONS.Search,
    title: 'Choose Experience',
    description: 'Browse curated adventures led by certified locals.'
  },
  {
    icon: ICONS.HandMetal,
    title: 'Book in 1 Click',
    description: 'Secure instant booking with safe digital payments.'
  },
  {
    icon: ICONS.Heart,
    title: 'Enjoy Authentic Moments',
    description: 'Experience true hospitality and Kyrgyz traditions.'
  },
  {
    icon: ICONS.Users,
    title: 'Support Communities',
    description: 'Revenue goes directly to supporting rural development.'
  }
];

export default function HowItWorks() {
  return (
    <section className="bg-surface-container-low py-24">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="font-headline font-extrabold text-4xl text-on-surface mb-4">How it Works</h2>
          <p className="text-on-surface-variant max-w-xl mx-auto">
            Seamless journey from your digital device to the heart of the Kyrgyz nomad spirit.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {STEPS.map((step, idx) => (
            <div key={idx} className="text-center group">
              <div className="w-20 h-20 rounded-full bg-white editorial-shadow flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <step.icon className="text-primary w-8 h-8" />
              </div>
              <h4 className="font-headline font-bold text-lg mb-2">{step.title}</h4>
              <p className="text-on-surface-variant text-sm px-4">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
