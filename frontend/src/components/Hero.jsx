import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 flex flex-col-reverse md:flex-row items-center">
        {/* Text Content */}
        <div className="w-full md:w-1/2 mt-12 md:mt-0 z-10 pr-0 md:pr-12">
          <div className="inline-block px-4 py-1.5 mb-6 rounded-full border border-gray-200 bg-white/50 backdrop-blur-sm text-xs font-semibold tracking-wider text-gray-600 uppercase">
            Redefining Wardrobe Management
          </div>
          <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight mb-6 text-gray-900">
            Elevate your <br className="hidden md:block"/>
            <span className="italic font-light">personal style.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-lg leading-relaxed font-light">
            Organize your closet, create stunning outfits with AI, and discover trends tailored specifically to you. Welcome to the future of fashion.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <Link to="/register" className="flex items-center justify-center px-8 py-4 bg-gray-900 text-white rounded-full font-medium hover:bg-gray-800 transition-all hover:shadow-xl hover:-translate-y-1 group">
              Start Your Journey
              <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a href="#features" className="flex items-center justify-center px-8 py-4 bg-transparent border border-gray-300 text-gray-900 rounded-full font-medium hover:border-gray-900 hover:bg-white transition-all">
              Explore Features
            </a>
          </div>
        </div>

        {/* Image Content */}
        <div className="w-full md:w-1/2 relative">
          <div className="relative rounded-[2rem] overflow-hidden shadow-2xl aspect-[4/5] md:aspect-square transform md:rotate-2 hover:rotate-0 transition-transform duration-700 ease-out">
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop" 
              alt="High fashion wardrobe" 
              className="object-cover w-full h-full hover:scale-105 transition-transform duration-1000"
            />
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute -z-10 top-1/2 right-[-10%] w-72 h-72 bg-[#e8e1d7] rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-[pulse_6s_ease-in-out_infinite]"></div>
          <div className="absolute -z-10 bottom-[-10%] left-10 w-72 h-72 bg-[#f3f0ea] rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-[pulse_6s_ease-in-out_infinite_2s]"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
