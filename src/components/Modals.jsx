import React, { useState } from 'react';
import { X, CheckCircle, ArrowRight, Lock, ExternalLink, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

// 1. Start Free Trial Modal
export const ScheduleModal = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'Designer / Creator'
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    confetti({
      particleCount: 90,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#001b29] text-white rounded-2xl max-w-lg w-full p-8 shadow-2xl relative border border-gray-800">
        <button 
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-gray-400 hover:text-white rounded-full hover:bg-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/40">
              <CheckCircle className="w-9 h-9" />
            </div>
            <h3 className="h3 text-white">Welcome to Draw Your Thoughts AI!</h3>
            <p className="text-sm text-gray-300">
              Thank you <span className="font-semibold text-white">{formData.name}</span>. Your free AI drawing canvas workspace has been created. Check your inbox to begin generating artwork.
            </p>
            <button 
              onClick={() => { setSubmitted(false); onClose(); }}
              className="btn-solid-cyan w-full py-3.5 mt-4 text-sm font-bold"
            >
              Launch Canvas Workspace
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00c8f0]/15 text-[#00c8f0] text-xs font-mono font-bold uppercase border border-[#00c8f0]/30">
              <Sparkles className="w-3.5 h-3.5" /> Start Drawing Free
            </div>

            <h3 className="h3 text-white">Get Instant Access</h3>
            <p className="text-xs text-gray-400">
              Turn napkin sketches and prompts into real-time visual artwork & production code.
            </p>

            <div>
              <label className="block text-xs font-mono font-bold uppercase text-gray-300 mb-1">Your Full Name</label>
              <input 
                type="text" 
                required 
                placeholder="Alex Morgan"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-2.5 rounded border border-gray-700 bg-[#001724] text-white focus:border-[#00c8f0] outline-none text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-mono font-bold uppercase text-gray-300 mb-1">Work or Personal Email</label>
              <input 
                type="email" 
                required 
                placeholder="alex@studio.com"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-4 py-2.5 rounded border border-gray-700 bg-[#001724] text-white focus:border-[#00c8f0] outline-none text-sm"
              />
            </div>

            <button type="submit" className="btn-solid-cyan w-full py-3.5 text-sm font-bold justify-center mt-2">
              <span>Start Drawing Free</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

// 2. Video Lightbox Modal
export const VideoModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-[#001b29] rounded-2xl max-w-4xl w-full p-6 shadow-2xl relative border border-gray-800 text-white">
        <div className="flex items-center justify-between pb-4 border-b border-gray-800 mb-4">
          <div className="flex items-center gap-2 font-mono text-xs text-[#00C8F0] uppercase font-bold">
            <Sparkles className="w-4 h-4" /> Draw Your Thoughts AI Showcase Demo
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white rounded-full hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative aspect-video rounded-xl bg-black overflow-hidden flex items-center justify-center border border-white/10">
          <iframe 
            className="w-full h-full"
            src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&mute=0" 
            title="Draw Your Thoughts AI Demo"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>

        <div className="pt-4 flex items-center justify-between text-xs text-gray-400 font-mono">
          <span>Real-time Sketch to Render Technology (2:45 min)</span>
          <button onClick={onClose} className="text-[#00C8F0] hover:underline">Close</button>
        </div>
      </div>
    </div>
  );
};

// 3. Ebook Modal Placeholder
export const EbookModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  return null;
};

// 4. Login Portal Modal
export const LoginModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#001b29] text-white rounded-2xl max-w-md w-full p-8 shadow-2xl relative border border-gray-800">
        <button 
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-gray-400 hover:text-white rounded-full hover:bg-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00c8f0]/15 text-[#00c8f0] text-xs font-mono font-bold uppercase mb-3 border border-[#00c8f0]/30">
          <Lock className="w-3.5 h-3.5" /> Select Portal
        </div>

        <h3 className="h3 text-white mb-2">Creator Login</h3>
        <p className="text-xs text-gray-400 mb-6">
          Sign into your Draw Your Thoughts AI workspace:
        </p>

        <div className="space-y-3">
          <button 
            onClick={() => onClose()}
            className="w-full text-left p-4 rounded-xl border border-gray-800 bg-[#001724] hover:border-[#00C8F0] transition-all flex items-center justify-between group"
          >
            <div>
              <div className="font-bold text-white group-hover:text-[#00C8F0] transition-colors">Creator Studio Canvas</div>
              <div className="text-xs text-gray-400">For individual designers & prompt engineers</div>
            </div>
            <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-[#00C8F0]" />
          </button>

          <button 
            onClick={() => onClose()}
            className="w-full text-left p-4 rounded-xl border border-gray-800 bg-[#001724] hover:border-[#00C8F0] transition-all flex items-center justify-between group"
          >
            <div>
              <div className="font-bold text-white group-hover:text-[#00C8F0] transition-colors">Enterprise Studio Workspace</div>
              <div className="text-xs text-gray-400">For creative teams & agency organizations</div>
            </div>
            <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-[#00C8F0]" />
          </button>
        </div>
      </div>
    </div>
  );
};
