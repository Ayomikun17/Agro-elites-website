import React from 'react';

const Hero = () => {
  return (
    <section className="h-screen flex items-center relative px-6 bg-[linear-gradient(rgba(0,0,0,0.6),rgba(0,0,0,0.4)),url('https://images.unsplash.com/photo-1592982537447-7440770cbfc9?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center">
      <div className="max-w-7xl mx-auto w-full pt-20">
        <div data-aos="fade-up" data-aos-duration="1000">
          <h1 className="text-4xl sm:text-6xl lg:text-8xl font-bold text-white mb-6 leading-tight">
            The Future of <br/><span className="text-[#FFC107]">Livestock Intelligence.</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-200 max-w-2xl mb-10 font-light">
            Modernizing large-scale agriculture through automated subsystems that monitor, manage, and optimize your herd in real-time.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Primary Button */}
            <button className="w-full sm:w-fit bg-[#FFC107] text-[#2E7D32] px-10 py-4 rounded-xl font-black uppercase tracking-widest text-center hover:bg-white hover:text-[#2E7D32] transition-all duration-300 whitespace-nowrap">
              Explore FMS
            </button>
            
            {/* Our Tech Button - Updated Hover State */}
            <button className="w-full sm:w-fit border border-white/40 text-white px-10 py-4 rounded-xl font-bold hover:bg-[#FFC107] hover:text-[#2E7D32] hover:border-[#FFC107] transition-all duration-300 text-center whitespace-nowrap">
              Our Tech
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;