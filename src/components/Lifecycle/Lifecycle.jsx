import React, { useState, useEffect, useRef } from 'react';

const Lifecycle = () => {
  const [progress, setProgress] = useState(0); 
  const [activeStep, setActiveStep] = useState(null);
  const sectionRef = useRef(null);

  const steps = [
    { id: 'collection', icon: 'fa-broadcast-tower', title: 'Data Collection', desc: 'Sensors gather raw biological and environmental data every 15 seconds.' },
    { id: 'transmission', icon: 'fa-satellite', title: 'Data Transmission', desc: 'Encrypted data is beamed via LoRaWAN to ensure stability in rural areas.' },
    { id: 'processing', icon: 'fa-server', title: 'Data Processing', desc: 'Edge computing cleans and categorizes raw data for analysis.' },
    { id: 'decision', icon: 'fa-brain', title: 'Smart Decision', desc: 'AI identifies health anomalies or heat cycles before they\'re visible.' },
    { id: 'automation', icon: 'fa-cogs', title: 'Real-time Automation', desc: 'System triggers physical responses like sorting gates or feeders.' },
    { id: 'reporting', icon: 'fa-desktop', title: 'Intelligent Reporting', desc: 'Actionable reports are sent directly to the farm dashboard.' }
  ];

  useEffect(() => {
    const handleWheel = (e) => {
      // Logic for boundary release: Allows natural scroll when at 0 or 100
      if (progress <= 0 && e.deltaY < 0) return;
      if (progress >= 100 && e.deltaY > 0) return;

      if (sectionRef.current) {
        e.preventDefault();
        setProgress(prev => {
          const sensitivity = 0.2; 
          const next = prev + (e.deltaY * sensitivity);
          return Math.min(Math.max(next, 0), 100);
        });
      }
    };

    const section = sectionRef.current;
    if (section) {
      // Fix: Correctly added listener with options
      section.addEventListener('wheel', handleWheel, { passive: false });
    }
    return () => {
      if (section) section.removeEventListener('wheel', handleWheel);
    };
  }, [progress]);

  const scrollProgress = progress / 100;

  return (
    <section 
      ref={sectionRef}
      id="process" 
      className="relative h-screen w-full bg-gray-50 flex flex-col items-center justify-center overflow-hidden px-4"
    >
      {/* Header */}
      <div className="text-center mb-6 md:mb-8">
        <h3 className="text-2xl lg:text-4xl font-black">
          Data Ecosystem <span className="text-[#2E7D32]">Lifecycle</span>
        </h3>
      </div>

      {/* Circle Container - Sized to fit screen at a glance */}
      <div className="relative w-[260px] h-[260px] md:w-[420px] md:h-[420px]">
        
        {/* Central Hub */}
        <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
          <div className={`w-14 h-14 md:w-20 md:h-20 rounded-full bg-white shadow-xl flex items-center justify-center border-4 transition-all duration-500 ${scrollProgress > 0.98 ? 'border-[#2E7D32] scale-110' : 'border-gray-100'}`}>
            <i className={`fas fa-cow text-xl md:text-2xl transition-colors duration-500 ${scrollProgress > 0.98 ? 'text-[#2E7D32]' : 'text-gray-300'}`}></i>
          </div>
        </div>

        {/* SVG Track */}
        <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none" viewBox="0 0 600 600">
          <circle cx="300" cy="300" r="260" fill="none" stroke="#e5e7eb" strokeWidth="2" strokeDasharray="8 8" />
          <circle 
            cx="300" cy="300" r="260" fill="none" stroke="#FFC107" strokeWidth="12" 
            strokeDasharray="1634" 
            strokeDashoffset={1634 - (1634 * scrollProgress)}
            strokeLinecap="round" 
            className="transition-all duration-75"
          />
        </svg>

        {steps.map((step, index) => {
          const threshold = index / (steps.length - 1);
          const isActive = scrollProgress >= threshold;
          const topPositions = [0, 25, 75, 100, 75, 25];
          const leftPositions = [50, 93, 93, 50, 7, 7];
          
          const labelAlign = leftPositions[index] > 50 
            ? 'left-full ml-3 text-left' 
            : leftPositions[index] < 50 
                ? 'right-full mr-3 text-right' 
                : 'top-full mt-3 text-center w-full';

          return (
            <div 
              key={step.id}
              className="absolute transition-all duration-500 transform -translate-x-1/2 -translate-y-1/2 z-30"
              style={{ top: `${topPositions[index]}%`, left: `${leftPositions[index]}%` }}
            >
              <div className={`relative group transition-all duration-500 ${isActive ? 'opacity-100' : 'opacity-20 scale-90'}`}>
                {/* Compact Labels */}
                <div className={`absolute ${labelAlign} whitespace-nowrap transition-all duration-500 ${isActive ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'}`}>
                  <span className="block text-[#FFC107] font-black text-[10px]">0{index + 1}</span>
                  <span className="block text-gray-800 font-bold text-[9px] md:text-[10px] uppercase tracking-tighter">{step.title}</span>
                </div>
                
                {/* Node Buttons */}
                <button 
                  onClick={() => setActiveStep(step)}
                  className={`w-10 h-10 md:w-14 md:h-14 bg-white border-[3px] md:border-4 rounded-xl flex items-center justify-center shadow-lg transition-all  ${isActive ? 'border-[#FFC107] text-[#2E7D32] scale-105' : 'border-gray-100 text-gray-300'}`}
                >
                  <i className={`fas ${step.icon} text-base md:text-lg`}></i>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal */}
      {activeStep && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl max-w-md w-full p-8 relative shadow-2xl">
            <button onClick={() => setActiveStep(null)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-900"><i className="fas fa-times"></i></button>
            <h4 className="text-2xl font-black mb-3 text-gray-900">{activeStep.title}</h4>
            <p className="text-gray-600 mb-6 text-sm leading-relaxed">{activeStep.desc}</p>
            <button onClick={() => setActiveStep(null)} className="w-full py-3 bg-[#2E7D32] text-white rounded-xl font-bold uppercase text-xs tracking-widest">Close</button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Lifecycle;