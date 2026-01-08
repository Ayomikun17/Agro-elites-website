import React from 'react'
import LivestockImg from '../../assets/livestock.png'

const About = () => {
  const stats = [
    { val: "20%", label: "Reduced Losses", desc: "Early diagnosis prevents herd mortality." },
    { val: "30%", label: "Labor Savings", desc: "Automated feeding and sensing reduce manual tasks." },
    { val: "High", label: "Traceability", desc: "Critical for food safety and export markets." }
  ];

  return (
    <>
      <section id="about" className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div data-aos="fade-right">
            <h2 className="text-[#2E7D32] font-bold tracking-[0.3em] uppercase text-sm mb-4">What We Do</h2>
            <h3 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">The Digital Brain of Your Farm</h3>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Agro-Elites provides an <strong>Automated Livestock Module</strong>—a digital subsystem within a Farm Management System (FMS).
            </p>
            <ul className="space-y-4 font-bold text-gray-800">
              {['Enhance Animal Welfare', 'Reduce Manual Labor by 30%', 'Real-time Environment Monitoring'].map(item => (
                <li key={item} className="flex items-center gap-3">
                  <i className="fas fa-check-circle text-[#2E7D32]"></i> {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative order-first lg:order-last" data-aos="zoom-in-left">
            <img src={LivestockImg} className="rounded-[2rem] shadow-2xl h-[300px] lg:h-[500px] w-full object-cover" alt="Livestock" />
          </div>
        </div>
      </section>

      <section id="impact" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 text-center mb-16">
          <h3 className="text-3xl lg:text-4xl font-bold">Driving Efficiency Through Data</h3>
        </div>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((s, i) => (
            <div key={i} className="p-10 bg-white rounded-3xl shadow-sm border border-gray-100" data-aos="fade-up" data-aos-delay={i * 100}>
              <div className="text-4xl font-black text-[#2E7D32] mb-4">{s.val}</div>
              <h4 className="text-xl font-bold mb-2">{s.label}</h4>
              <p className="text-gray-500 text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default About