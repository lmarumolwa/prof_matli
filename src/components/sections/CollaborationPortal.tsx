import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, Users, Briefcase, PlusCircle, CheckCircle2 } from 'lucide-react';
import { CURRENT_PROJECTS } from '../../constants';

export default function CollaborationPortal() {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    setTimeout(() => setFormState('success'), 1500);
  };

  return (
    <section id="collaboration" className="py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Left: Current Projects */}
          <div className="lg:col-span-7">
            <div className="mb-10">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-1 block">Strategic Partnerships</span>
              <h2 className="text-3xl font-bold text-slate-900 mt-1 mb-2">Collaboration Portal</h2>
              <div className="h-1 w-12 bg-blue-600"></div>
            </div>

            <div className="space-y-4">
              <h4 className="text-[11px] font-black uppercase text-slate-400 mb-4 tracking-widest">Active Project Pipelines</h4>
              {CURRENT_PROJECTS.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="p-5 bg-white border border-slate-200 rounded-xl shadow-sm group hover:border-blue-300 transition-colors"
                >
                  <div className="flex justify-between items-start mb-3">
                    <span className={`px-2 py-0.5 text-[9px] font-bold uppercase rounded-full ${
                      project.status === 'Open' ? 'bg-green-100 text-green-700' : 'bg-blue-50 text-blue-700'
                    }`}>
                      {project.status === 'Open' ? 'Open for Partners' : 'Internal Phase'}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">ID: {project.id.toUpperCase()}</span>
                  </div>
                  <h5 className="text-sm font-bold mb-1 text-slate-900 group-hover:text-blue-600 transition-colors">{project.title}</h5>
                  <p className="text-xs text-slate-500 leading-relaxed mb-4">
                    {project.description}
                  </p>
                  <button className="text-[10px] font-bold text-blue-600 uppercase tracking-widest flex items-center hover:translate-x-1 transition-transform group/btn">
                    Request Briefing <span className="ml-2 text-lg group-hover/btn:translate-x-1 transition-transform">→</span>
                  </button>
                </motion.div>
              ))}
              
              <button className="w-full py-6 border-2 border-dashed border-slate-200 rounded-xl text-slate-300 hover:border-blue-200 hover:text-blue-500 transition-all flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-widest">
                <PlusCircle size={18} />
                Propose New Initiative
              </button>
            </div>
          </div>

          {/* Right: Engagement Form */}
          <div className="lg:col-span-5">
            <div className="bg-slate-900 p-8 md:p-10 rounded-2xl text-white shadow-xl h-fit lg:sticky lg:top-24">
              <div className="flex items-center gap-4 mb-6 pb-6 border-b border-slate-800">
                <img 
                  src="/src/assets/images/regenerated_image_1780862139083.jpg" 
                  alt="Professor Walter Matli" 
                  className="w-12 h-12 rounded-full border border-slate-700 object-cover bg-slate-800" 
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="text-sm font-bold leading-none">Prof. Walter Matli</h4>
                  <span className="text-[9px] text-slate-400 mt-1 block uppercase tracking-wider font-semibold">Department Chair & PI</span>
                </div>
              </div>

              <div className="mb-8">
                <h3 className="text-xl font-bold mb-2">Researcher Network</h3>
                <p className="text-[11px] text-slate-400 uppercase tracking-widest font-semibold font-sans">Join the academic collaboration database</p>
              </div>

              {formState === 'success' ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10"
                >
                  <CheckCircle2 className="w-12 h-12 text-blue-500 mx-auto mb-4" />
                  <h4 className="text-sm font-bold uppercase tracking-widest">Profile Registered</h4>
                  <p className="text-[10px] text-slate-400 mt-2">You will receive the next call for proposals via email.</p>
                  <button 
                    onClick={() => setFormState('idle')}
                    className="mt-6 text-xs text-blue-400 font-bold uppercase tracking-widest hover:text-white transition-colors"
                  >
                    New Submission
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[9px] font-black uppercase tracking-[0.2em] text-slate-500 mb-2">Entity Name</label>
                    <input 
                      required
                      type="text" 
                      className="w-full bg-slate-800 border-transparent focus:bg-slate-700 focus:ring-0 rounded-lg px-4 py-2.5 text-xs text-white transition-all outline-none"
                      placeholder="University / Research Lab"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[9px] font-black uppercase tracking-[0.2em] text-slate-500 mb-2">Email</label>
                      <input 
                        required
                        type="email" 
                        className="w-full bg-slate-800 border-transparent focus:bg-slate-700 focus:ring-0 rounded-lg px-4 py-2.5 text-xs text-white transition-all outline-none"
                        placeholder="research@entity.edu"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] font-black uppercase tracking-[0.2em] text-slate-500 mb-2">Pillar</label>
                      <select className="w-full bg-slate-800 border-transparent focus:bg-slate-700 focus:ring-0 rounded-lg px-4 py-2.5 text-xs text-white transition-all outline-none appearance-none">
                        <option>4IR Strategy</option>
                        <option>ICT for NEETs</option>
                        <option>IS Governance</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[9px] font-black uppercase tracking-[0.2em] text-slate-500 mb-2">Overview</label>
                    <textarea 
                      required
                      rows={3}
                      className="w-full bg-slate-800 border-transparent focus:bg-slate-700 focus:ring-0 rounded-lg px-4 py-2.5 text-xs text-white transition-all outline-none resize-none"
                      placeholder="Area of collaboration interest..."
                    />
                  </div>

                  <button 
                    disabled={formState === 'submitting'}
                    type="submit"
                    className="w-full bg-white text-slate-900 text-[10px] font-bold uppercase tracking-widest rounded-lg py-3 hover:bg-blue-600 hover:text-white transition-all active:scale-95"
                  >
                    {formState === 'submitting' ? 'Processing...' : 'Create Academic Profile'}
                  </button>
                  
                  <p className="text-[8px] text-slate-500 text-center uppercase tracking-widest pt-2">
                    Secured Academic Database • ORCID Authentication Supported
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
