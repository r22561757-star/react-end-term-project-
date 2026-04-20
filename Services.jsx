import { motion } from 'motion/react';
import { Activity, Beaker, Heart, ShieldPlus, Stethoscope, Microscope, Pill, Ambulance } from 'lucide-react';

const services = [
  {
    title: 'OPD Services',
    desc: 'Comprehensive outpatient consulting and treatment across various specializations.',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=500'
  },
  {
    title: 'ICU',
    desc: 'Intensive care unit equipped with advanced life support systems and 24/7 monitoring.',
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=500'
  },
  {
    title: 'Operation Theatre',
    desc: 'State-of-the-art operation theatres for safe and sterile surgical procedures.',
    image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=500'
  },
  {
    title: 'X-Ray',
    desc: 'High-quality digital X-Ray imaging for quick and accurate diagnostics.',
    image: 'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&q=80&w=500'
  },
  {
    title: 'ECG',
    desc: 'Electrocardiogram services for immediate heart condition assessment.',
    image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=500'
  },
  {
    title: 'Lab',
    desc: 'Fully equipped medical laboratory for comprehensive blood and pathology tests.',
    image: 'https://images.unsplash.com/photo-1579154236594-e170940589d3?auto=format&fit=crop&q=80&w=500'
  },
  {
    title: 'Oxygen Supply',
    desc: 'Uninterrupted medical grade oxygen supply across triage and inpatient facilities.',
    image: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&q=80&w=500'
  },
  {
    title: 'Medical Shop',
    desc: 'In-house pharmacy stocked with all essential medicines and supplies.',
    image: 'https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&q=80&w=500'
  },
  {
    title: 'Ambulance',
    desc: 'Rapid response ambulance services equipped with life-saving apparatus.',
    image: 'https://images.unsplash.com/photo-1587745416684-47953f16f02f?auto=format&fit=crop&q=80&w=500'
  },
  {
    title: 'Lift Available',
    desc: 'Dedicated elevator access ensuring easy mobility for patients and stretchers.',
    image: 'https://images.unsplash.com/photo-1517639493569-5666a7b2f494?auto=format&fit=crop&q=80&w=500'
  },
  {
    title: 'Home Services',
    desc: 'Medical care, testing, and nursing services delivered at your doorstep.',
    image: 'https://images.unsplash.com/photo-1581578731522-745a05ad9ad5?auto=format&fit=crop&q=80&w=500'
  }
];

export default function Services() {
  return (
    <div className="pb-24">
      {/* Header */}
      <div className="bg-slate-50 py-24 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">Comprehensive Healthcare Services</h1>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg leading-relaxed">
            Dedicated to providing exceptional medical care through our state-of-the-art facilities and expert clinical teams.
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all group overflow-hidden"
            >
              <div className="h-48 w-full overflow-hidden bg-slate-100 relative">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-blue-900/10 group-hover:bg-blue-900/0 transition-colors"></div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">{service.title}</h3>
                <p className="text-slate-500 leading-relaxed text-sm flex-grow">{service.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Featured Service */}
        <div className="mt-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4 block">Featured Service</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Advanced Telemedicine Services</h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              Consult with our expert doctors from the comfort of your home. Our secure telemedicine platform allows you to have video consultations, share reports, and get prescriptions digitally.
            </p>
            <ul className="space-y-4 mb-10">
              {['Secure Video Calls', 'Digital Prescriptions', 'Report Sharing', 'Easy Scheduling'].map((item, i) => (
                <li key={i} className="flex items-center text-slate-700 font-medium">
                  <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center mr-3">
                    <Activity className="h-3 w-3 text-emerald-600" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
            <button className="px-10 py-4 bg-slate-900 text-white rounded-full font-bold hover:bg-slate-800 transition-all shadow-lg">
              Learn More About Telemedicine
            </button>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <img
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1000"
              alt="Telemedicine Service"
              className="rounded-[3rem] shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
