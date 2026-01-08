import React from 'react';
import Logo1 from "../../assets/logo1.png"

const Footer = () => {
  return (
    <footer className="bg-[#2E7D32] text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-[#2E7D32] shadow-lg">
                <img src={Logo1} alt='logo' className='w-30 h-10' />
              </div>
              <span className="text-xl font-extrabold tracking-tighter text-white">AGRO-ELITES</span>
            </div>
            <p className="text-green-50/80 text-sm leading-relaxed">Leading the digital revolution in livestock management. Intelligence and automation for modern agriculture.</p>
            <div className="flex gap-4">
              {['linkedin-in', 'twitter', 'instagram'].map(icon => (
                <a key={icon} href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#FFC107] hover:text-[#2E7D32] transition-all"><i className={`fab fa-${icon}`}></i></a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6 text-[#FFC107]">Quick Links</h4>
            <ul className="space-y-3 text-sm text-green-50/70">
              {['About', 'Impact', 'Process', 'FAQ'].map(item => (
                <li key={item}><a href={`#${item.toLowerCase()}`} className="hover:text-white transition-all">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-[#FFC107]">Our Services</h4>
            <ul className="space-y-3 text-sm text-green-50/70">
              <li>Automated FMS Modules</li>
              <li>IoT Sensor Deployment</li>
              <li>Health Analytics</li>
              <li>Environment Control</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-[#FFC107]">Contact Us</h4>
            <ul className="space-y-4 text-sm text-green-50/70">
              <li className="flex items-start gap-3"><i className="fas fa-map-marker-alt mt-1 text-[#FFC107]"></i><span>123 Agrotech Plaza, Abuja, Nigeria</span></li>
              <li className="flex items-center gap-3"><i class="fas fa-phone-alt text-[#FFC107]"></i><span>+234 (0) 800 AGRO ELITE</span></li>
              <li className="flex items-center gap-3"><i class="fas fa-envelope text-[#FFC107]"></i><span>solutions@agroelites.com</span></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-white/10 text-center text-xs font-bold uppercase tracking-widest text-green-100/40">
          <p>&copy; 2026 Agro-Elites Integrated Farms Limited.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;