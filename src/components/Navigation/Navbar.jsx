import React, { useState } from 'react';
import Logo1 from "../../assets/logo1.png"


const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'What We Do', href: '#about' },
    { name: 'Impact', href: '#impact' },
    { name: 'Tech', href: '#components' },
    { name: 'Lifecycle', href: '#process' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <>
      <nav className="fixed w-full z-[100] bg-white/95 backdrop-blur-md border-b border-gray-100 py-4 px-6 lg:px-16 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#2E7D32] rounded-lg flex items-center justify-center text-white shadow-lg">
            <img src={Logo1} alt="logo" />
          </div>
          <span className="text-xl font-extrabold tracking-tighter text-[#2E7D32]">AGRO-ELITES</span>
        </div>
        
        <div className="hidden lg:flex gap-8 font-bold text-xs uppercase tracking-widest text-gray-500">
          {navLinks.map(link => (
            <a key={link.name} href={link.href} className="hover:text-green-700 transition">{link.name}</a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden md:block bg-[#2E7D32] text-white px-8 py-3 rounded-full font-bold text-xs uppercase tracking-widest hover:shadow-xl transition transform hover:-translate-y-1">
            Get Started
          </button>
          <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden text-[#2E7D32] text-2xl p-2">
            <i className={`fas ${isOpen ? 'fa-times' : 'fa-bars'}`}></i>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 z-[90] bg-white pt-24 px-6 lg:hidden flex flex-col gap-6 font-bold text-lg text-gray-800 transition-all duration-300 ${isOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'}`}>
        {navLinks.map(link => (
          <a key={link.name} href={link.href} onClick={() => setIsOpen(false)} className="border-b pb-4 border-gray-100">{link.name}</a>
        ))}
      </div>
    </>
  );
};

export default Navbar;