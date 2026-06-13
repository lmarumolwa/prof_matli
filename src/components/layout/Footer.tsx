import React from 'react';
import { Linkedin, Twitter, Mail, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="h-16 bg-white border-t border-slate-200 py-4 flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex justify-between items-center w-full text-[10px] font-semibold text-slate-400 uppercase tracking-widest font-sans">
        <div>© 2026 Professor Walter Matli | Academic & Tech Solutions</div>
        <div className="hidden md:flex space-x-8">
          <span className="hover:text-slate-900 cursor-pointer transition-colors">ORCID: 0000-0002-XXXX</span>
          <span className="hover:text-slate-900 cursor-pointer transition-colors">IEEE Senior Member</span>
          <span className="hover:text-slate-900 cursor-pointer transition-colors">Department of Information Systems</span>
        </div>
      </div>
    </footer>
  );
}
