import React from 'react';
import { motion } from 'motion/react';
import { Cpu, Users, Network, ArrowRight } from 'lucide-react';
import { RESEARCH_PILLARS } from '../../constants';

const icons = {
  Cpu: Cpu,
  Users: Users,
  Network: Network
};

export default function ResearchPillars() {
  return (
    <section id="research-pillars" className="py-24 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <span className="text-[10px] font-black text-blue-600 uppercase tracking-[0.3em] mb-4 block">Scientific Infrastructure</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-none uppercase tracking-tighter">Academic <br /> Frameworks.</h2>
          </div>
          <div className="md:w-1/3">
            <p className="text-slate-500 text-sm leading-relaxed font-medium border-l border-slate-200 pl-6">
              Professor Matli’s research focuses on the intersection of socio-economic progress and exponential technology integration.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-l border-slate-200">
          {RESEARCH_PILLARS.map((pillar, index) => {
            const Icon = icons[pillar.icon as keyof typeof icons];
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                className="p-10 border-r border-b border-slate-200 hover:bg-slate-50 transition-all group flex flex-col h-full"
              >
                <div className="mb-8 overflow-hidden">
                  <div className="text-5xl font-black text-slate-100 group-hover:text-slate-200 transition-colors mb-4">{index + 1}</div>
                  <div className="text-slate-900 bg-white shadow-lg w-14 h-14 rounded-lg flex items-center justify-center border border-slate-100 ring-4 ring-slate-50">
                    <Icon size={24} />
                  </div>
                </div>
                <h3 className="text-xl font-black mb-3 text-slate-900 uppercase tracking-tight">{pillar.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-10 flex-grow font-medium">
                  {pillar.description}
                </p>
                <a href="#" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 group-hover:text-blue-600 transition-colors">
                  Framework Specs <ArrowRight size={14} />
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
