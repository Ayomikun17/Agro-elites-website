import React, { useState, useEffect } from 'react';

const Testimonial = () => {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const data = [
    { name: "Sarah J.", role: "Dairy Farmer", text: "Agro-Elites transformed our dairy farm. We've seen a 15% increase in milk yield.", img: "https://i.pravatar.cc/150?u=sarah" },
    { name: "Michael T.", role: "Ops Manager", text: "The automation features are incredible. Our labor efficiency has never been higher.", img: "https://i.pravatar.cc/150?u=michael" },
    { name: "Kayode O.", role: "Veterinarian", text: "Traceability is paramount. This system gives us granular data on every animal.", img: "https://i.pravatar.cc/150?u=elena" }
  ];

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % data.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + data.length) % data.length);
  };

  useEffect(() => {
    if (!isPaused) {
      const timer = setInterval(nextSlide, 8000);
      return () => clearInterval(timer);
    }
  }, [isPaused]);

  return (
    <section id="testimonials" className="py-24 bg-[#2E7D32] text-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-[#FFC107] font-bold uppercase tracking-widest text-sm mb-12">Testimonials</h2>
        
        <div 
          className="relative h-[450px] sm:h-[350px]"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {data.map((item, i) => (
            <div 
              key={i} 
              className={`absolute inset-0 transition-all duration-700 ${
                i === current ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12 pointer-events-none'
              }`}
            >
              <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-[2rem] h-full flex flex-col justify-center items-center">
                <i className="fas fa-quote-left text-[#FFC107] text-3xl mb-6"></i>
                <p className="text-xl lg:text-2xl font-light italic mb-8">"{item.text}"</p>
                <div className="flex items-center gap-4 text-left">
                  <img src={item.img} className="w-12 h-12 rounded-full border-2 border-[#FFC107]" alt={item.name} />
                  <div>
                    <h6 className="font-bold text-[#FFC107]">{item.name}</h6>
                    <p className="text-xs uppercase opacity-60">{item.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Controls */}
        <div className="flex flex-col items-center gap-8 mt-12">
          <div className="flex items-center gap-6">
            <button 
              onClick={prevSlide}
              className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center hover:bg-[#FFC107] hover:text-[#2E7D32] hover:border-[#FFC107] transition-all group"
              aria-label="Previous testimonial"
            >
              <i className="fas fa-arrow-left group-active:-translate-x-1 transition-transform"></i>
            </button>

            <div className="flex justify-center gap-3">
              {data.map((_, i) => (
                <button 
                  key={i} 
                  onClick={() => setCurrent(i)} 
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === current ? 'bg-[#FFC107] w-8' : 'bg-white/20 w-4'
                  }`} 
                />
              ))}
            </div>

            <button 
              onClick={nextSlide}
              className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center hover:bg-[#FFC107] hover:text-[#2E7D32] hover:border-[#FFC107] transition-all group"
              aria-label="Next testimonial"
            >
              <i className="fas fa-arrow-right group-active:translate-x-1 transition-transform"></i>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;