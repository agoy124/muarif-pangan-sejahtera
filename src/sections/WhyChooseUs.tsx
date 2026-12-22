import SectionTitle from '../components/SectionTitle';

const features = [
  {
    id: 1,
    title: 'Export-Ready Packaging',
    description: 'Customizable packaging solutions meeting international shipping standards and requirements.',
    icon: '📦'
  },
  {
    id: 2,
    title: 'Consistent Quality',
    description: 'Rigorous quality control at every production stage ensuring batch-to-batch consistency.',
    icon: '✅'
  },
  {
    id: 3,
    title: 'Competitive Pricing',
    description: 'Cost-effective solutions without compromising on quality or reliability.',
    icon: '💰'
  },
  {
    id: 4,
    title: 'Reliable Logistics',
    description: 'Established shipping networks and customs clearance expertise for seamless delivery.',
    icon: '🚢'
  },
  {
    id: 5,
    title: 'Sustainable Sourcing',
    description: '100% renewable biomass from certified sustainable agricultural waste streams.',
    icon: '🌱'
  },
  {
    id: 6,
    title: 'Compliance Certified',
    description: 'Meet international standards including ISO, CE, and export documentation requirements.',
    icon: '📜'
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <SectionTitle title="Why Choose Us" subtitle="Export Excellence" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {features.map((feature) => (
            <div key={feature.id} className="relative group">
              <div className="absolute inset-0 bg-amber-500/5 rounded-2xl transform group-hover:scale-105 transition-transform duration-300"></div>
              <div className="relative bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100">
                <div className="w-16 h-16 bg-amber-100 rounded-xl flex items-center justify-center text-3xl mb-6 group-hover:bg-amber-500 group-hover:text-white transition-colors duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-20 bg-slate-900 rounded-3xl p-8 lg:p-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <p className="text-4xl lg:text-5xl font-bold text-amber-400">5000+</p>
              <p className="text-slate-300">Export Tons</p>
            </div>
            <div className="space-y-2">
              <p className="text-4xl lg:text-5xl font-bold text-amber-400">15+</p>
              <p className="text-slate-300">Countries</p>
            </div>
            <div className="space-y-2">
              <p className="text-4xl lg:text-5xl font-bold text-amber-400">100%</p>
              <p className="text-slate-300">Quality Control</p>
            </div>
            <div className="space-y-2">
              <p className="text-4xl lg:text-5xl font-bold text-amber-400">24/7</p>
              <p className="text-slate-300">Export Support</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}