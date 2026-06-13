import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowDownRight, Award, Zap, Users, FileText, Camera } from 'lucide-react';

const PROF_IMAGES = [
  {
    src: '/src/assets/images/regenerated_image_1780862139999.jpg',
    caption: 'Official Portrait',
    desc: 'Professor Walter Matli, Lead Investigator'
  },
  {
    src: '/src/assets/images/regenerated_image_1780862140957.jpg',
    caption: 'Academic Profile',
    desc: 'Consultant & Speaker'
  },
  {
    src: '/src/assets/images/regenerated_image_1780862141991.jpg',
    caption: 'unisa Keynote',
    desc: 'SBL Gallagher Convention Centre address'
  },
  {
    src: '/src/assets/images/regenerated_image_1780862142958.jpg',
    caption: 'Public Engagement',
    desc: 'National Press Club speaker address'
  }
];

export default function Hero() {
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [hasClickedThumbnail, setHasClickedThumbnail] = useState(false);

  const activeImgSrc = hasClickedThumbnail 
    ? PROF_IMAGES[activeImgIndex].src 
    : '/src/assets/images/regenerated_image_1780862139083.jpg';

  const activeImgDesc = hasClickedThumbnail 
    ? PROF_IMAGES[activeImgIndex].desc 
    : 'Professor Walter Matli, Lead Investigator';

  const activeImgCaption = hasClickedThumbnail 
    ? PROF_IMAGES[activeImgIndex].caption 
    : 'Official Portrait';

  return (
    <section className="relative min-h-[90vh] flex items-center pt-32 pb-24 bg-white overflow-hidden border-b border-slate-100">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50 -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-3 mb-8">
                <span className="px-3 py-1 bg-slate-900 text-white text-[10px] font-bold uppercase tracking-widest rounded-sm">Principal Investigator</span>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">IS Strategy • 4IR Expert</span>
              </div>
              
              <h1 className="text-6xl md:text-8xl font-extrabold leading-[0.85] text-slate-900 mb-8 tracking-tighter uppercase">
                Researching <br />
                <span className="text-blue-600 italic font-medium tracking-normal lowercase">Socio-Impact.</span>
              </h1>
              
              <div className="max-w-xl pb-12 border-b border-slate-200 mb-10">
                <p className="text-lg text-slate-500 leading-relaxed font-medium">
                  Professor Walter Matli specializes in the strategic integration of Information Systems and 4IR technologies, creating sustainable digital pathways for marginalized youth (NEETs) and SMEs.
                </p>
              </div>

              <div className="flex flex-wrap gap-6">
                <a href="#collaboration" className="px-10 py-4 bg-slate-900 text-white rounded-full font-bold uppercase tracking-widest text-[10px] hover:bg-blue-600 transition-all flex items-center gap-3 group">
                  Initiate Partnership <ArrowDownRight size={16} className="group-hover:translate-x-1 group-hover:translate-y-1 transition-transform" />
                </a>
                <a href="#research-pillars" className="px-10 py-4 border border-slate-200 text-slate-900 rounded-full font-bold uppercase tracking-widest text-[10px] hover:bg-slate-50 transition-all">
                  Explore Research Frameworks
                </a>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-5 relative mt-8 lg:mt-0">
            <div className="flex flex-col gap-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl shadow-slate-200 border-8 border-white bg-slate-50"
              >
                <AnimatePresence mode="wait">
                  <motion.img 
                    key={activeImgSrc}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    src={activeImgSrc} 
                    alt={activeImgCaption}
                    className="w-full h-full object-cover transition-all"
                    referrerPolicy="no-referrer"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-60 pointer-events-none" />
                <div className="absolute bottom-6 left-6 right-6 text-white z-10 pointer-events-none">
                  <div className="flex items-center gap-2 mb-1">
                    <Camera size={14} className="text-blue-400" />
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-300">Active View</p>
                  </div>
                  <p className="text-sm font-bold tracking-tight uppercase">{activeImgDesc}</p>
                </div>
              </motion.div>

              {/* Thumbnails to Switch Images */}
              <div className="grid grid-cols-4 gap-3 bg-slate-50 p-3 rounded-xl border border-slate-100">
                {PROF_IMAGES.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => {
                        setActiveImgIndex(index);
                        setHasClickedThumbnail(true);
                    }}
                    className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                      activeImgIndex === index 
                        ? 'border-blue-600 scale-95 ring-4 ring-blue-50' 
                        : 'border-transparent hover:border-slate-300 hover:scale-105'
                    }`}
                  >
                    <img 
                      src={img.src} 
                      alt={img.caption} 
                      className="w-full h-full object-cover" 
                      referrerPolicy="no-referrer"
                    />
                    <div className={`absolute inset-0 bg-slate-900/40 transition-opacity ${activeImgIndex === index ? 'opacity-0' : 'opacity-20 group-hover:opacity-0'}`} />
                  </button>
                ))}
              </div>
            </div>

            {/* Float Elements */}
            <div className="absolute -left-12 top-10 bg-white p-5 rounded-xl shadow-lg border border-slate-100 hidden xl:block animate-bounce-slow z-20">
              <div className="text-2xl font-black text-slate-900">4.2k</div>
              <div className="text-[9px] font-bold uppercase tracking-widest text-slate-400">Total Citations</div>
            </div>
          </div>

        </div>

        {/* Stats Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 mt-28 py-8 border-t border-slate-100">
          {[
            { label: 'H-Index', value: '34+', icon: Award },
            { label: 'Publications', value: '120+', icon: FileText },
            { label: 'Projects', value: '18', icon: Zap },
            { label: 'PhDs Led', value: '12', icon: Users }
          ].map((stat, i) => (
            <div key={i} className="flex flex-col">
              <div className="text-3xl font-black text-slate-900 mb-1">{stat.value}</div>
              <div className="text-[10px] uppercase tracking-[0.2em] font-black text-slate-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
