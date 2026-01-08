import React from 'react';
import LivestockImg from '../../assets/livestock.png'

const Pillars = () => {
  const pillars = [
    { icon: 'fa-id-card', title: 'Identification', desc: 'RFID individual tracking for absolute herd precision.' },
    { icon: 'fa-heartbeat', title: 'Health Monitoring', desc: 'Smart tags for real-time vitals and proactive alerts.' },
    { icon: 'fa-robot', title: 'Automation', desc: 'AI-driven feeding and automated sorting gates.' },
    { icon: 'fa-venus-mars', title: 'Reproduction', desc: 'Heat detection to maximize reproduction yield.' },
    { icon: 'fa-cloud-sun', title: 'Environment', desc: 'IoT monitoring for gas levels and temp control.' },
    { icon: 'fa-chart-line', title: 'Analytics', desc: 'ML models recommending actionable farm steps.' }
  ];

  return (
    <section id="components" className="py-24 lg:py-32 bg-white relative overflow-hidden">
      
      {/* --- The Integrated Image Underlay --- */}
      <div className="absolute right-0 top-0 w-full lg:w-[100%] h-full z-0 pointer-events-none opacity-10 lg:opacity-75">
        <img 
          src={LivestockImg} 
          className="w-full h-full object-cover [mask-image:linear-gradient(to_left,black_20%,transparent_100%)]" 
          alt="Livestock Background" 
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-[#2E7D32] font-bold tracking-[0.3em] uppercase text-sm mb-4">Architecture</h2>
          <h3 className="text-3xl lg:text-5xl font-black text-slate-900">6 Pillars of the Module</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pillars.map((p, i) => (
            <div 
              key={i} 
              data-aos="fade-up"
              data-aos-delay={i * 100}
              className="group p-8 lg:p-10 rounded-[2.5rem] border border-gray-100 bg-white/80 backdrop-blur-sm hover:bg-white hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-[#2E7D32] mb-6 shadow-sm group-hover:bg-[#2E7D32] group-hover:text-white transition-colors">
                <i className={`fas ${p.icon} text-xl`}></i>
              </div>
              <h4 className="text-xl font-bold mb-3">{p.title}</h4>
              <p className="text-gray-600 text-sm leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pillars;