import React, { useState } from 'react';
import { motion } from 'motion/react';
import { FileText, ExternalLink, Filter, Search } from 'lucide-react';
import { PUBLICATIONS } from '../../constants';

export default function Publications() {
  const [filter, setFilter] = useState('All');

  const filteredPublications = filter === 'All' 
    ? PUBLICATIONS 
    : PUBLICATIONS.filter(p => p.type === filter);

  return (
    <section id="publications" className="py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-4 block">Knowledge Repository</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-8 uppercase tracking-tighter">Publications.</h2>
            <div className="flex flex-wrap gap-3">
              {['All', 'Journal', 'Conference', 'Book Chapter'].map(type => (
                <button
                  key={type}
                  onClick={() => setFilter(type)}
                  className={`px-5 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${
                    filter === type ? 'bg-slate-900 text-white shadow-lg' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="w-full overflow-hidden border border-slate-200 rounded-xl bg-white shadow-sm">
          {/* Header */}
          <div className="hidden md:grid grid-cols-12 bg-slate-50 p-4 border-b border-slate-200 text-[9px] uppercase font-black text-slate-400 tracking-[0.2em]">
            <div className="col-span-1">Issue</div>
            <div className="col-span-11 pl-4">Research Investigation Details</div>
          </div>

          {/* Rows */}
          <div className="divide-y divide-slate-100">
            {filteredPublications.map((pub, index) => (
              <motion.div
                key={pub.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                className="grid grid-cols-1 md:grid-cols-12 p-8 md:p-6 items-center hover:bg-slate-50 transition-colors group cursor-pointer"
              >
                <div className="col-span-1 text-slate-900 font-black text-sm mb-4 md:mb-0">
                  {pub.year}
                </div>
                <div className="col-span-11 md:pl-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="max-w-2xl">
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-tight mb-2">
                      {pub.title}
                    </h3>
                    <div className="flex items-center gap-4">
                       <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{pub.authors}</span>
                       <div className="w-1 h-1 rounded-full bg-slate-200"></div>
                       <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">{pub.type}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <span className="text-xs font-medium text-slate-400 font-mono hidden lg:block">{pub.venue}</span>
                    <a href="#" className="p-3 bg-slate-900 text-white rounded-lg hover:bg-blue-600 transition-all shadow-md">
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex items-center justify-center gap-4 text-slate-300 text-[9px] uppercase tracking-[0.3em] font-black">
          <div className="h-px w-12 bg-slate-100"></div>
          ORCID Verified Knowledge Base
          <div className="h-px w-12 bg-slate-100"></div>
        </div>
      </div>
    </section>
  );
}
