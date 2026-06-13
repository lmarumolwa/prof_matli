import React from 'react';
import { motion } from 'motion/react';
import { Youtube, ExternalLink, Play, Clock } from 'lucide-react';
import { useYouTubeFeed } from '../../hooks/useYouTubeFeed';

export default function ValorizationHub() {
  const { videos, loading, error } = useYouTubeFeed();

  return (
    <section id="valorization-hub" className="py-24 bg-white text-slate-900 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <span className="text-[10px] font-bold text-blue-600 uppercase tracking-[0.2em] mb-1 block">Public Engagement</span>
            <h2 className="text-4xl md:text-5xl font-light text-slate-900 mt-1 mb-4 leading-tight">
              Valorization <span className="font-bold italic">Hub</span>
            </h2>
            <p className="text-slate-500 text-sm max-w-md leading-relaxed">
              Translating complex academic findings into actionable 4IR insights for the digital economy and youth development.
            </p>
          </div>
          <a 
            href="#" 
            className="inline-flex items-center gap-2 px-6 py-2.5 border border-slate-200 rounded-full hover:bg-slate-50 transition-colors text-xs uppercase tracking-widest font-bold text-slate-600"
          >
            Visit Archive <ExternalLink size={14} />
          </a>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse bg-slate-100 aspect-video rounded-lg" />
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-20 border border-dashed border-slate-200 rounded-xl">
            <p className="text-slate-400 text-sm font-bold uppercase tracking-widest mb-2">Notice: YouTube API Synchronization Pending</p>
            <p className="text-slate-500 text-xs italic">Displaying research-centric media highlights.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {videos.map((video, index) => (
              <motion.div
                key={video.id.videoId}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-video rounded-lg overflow-hidden mb-4 bg-slate-100">
                  <img 
                    src={video.snippet.thumbnails.high.url} 
                    alt={video.snippet.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-transform">
                      <div className="w-0 h-0 border-t-6 border-t-transparent border-l-[10px] border-l-slate-900 border-b-6 border-b-transparent ml-1"></div>
                    </div>
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black/80 text-white text-[9px] px-1.5 py-0.5 rounded font-mono">
                    HD
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-bold leading-snug group-hover:text-blue-600 transition-colors mb-2">
                    {video.snippet.title}
                  </h3>
                  <p className="text-[11px] text-slate-500 line-clamp-2 uppercase tracking-wide font-semibold">
                    {video.snippet.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
