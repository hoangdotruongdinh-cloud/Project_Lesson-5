import { Shirt, Sparkles, TrendingUp } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <Shirt size={32} className="text-gray-900" />,
      title: "Digital Wardrobe",
      description: "Digitize your closet. Keep track of what you own, how often you wear it, and organize by seasons or occasions."
    },
    {
      icon: <Sparkles size={32} className="text-gray-900" />,
      title: "Smart Mix & Match",
      description: "Let our smart algorithm suggest outfits based on your current wardrobe, weather, and specific events."
    },
    {
      icon: <TrendingUp size={32} className="text-gray-900" />,
      title: "Trend Insights",
      description: "Discover new fashion trends that match your personal style. Get recommendations on essential pieces to add."
    }
  ];

  return (
    <section id="features" className="py-24 bg-white border-t border-gray-100">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl font-serif font-bold text-gray-900 mb-6">Designed for the Fashion Conscious</h2>
          <p className="text-gray-600 text-lg">
            Everything you need to express yourself through clothing, perfectly organized in one beautiful application.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {features.map((feature, index) => (
            <div key={index} className="group p-8 rounded-3xl bg-[#fdfbf7] border border-[#f3f0ea] hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <div className="w-16 h-16 rounded-2xl bg-white shadow-sm border border-gray-100 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-serif font-bold text-gray-900 mb-4">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed font-light">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
