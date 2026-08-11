import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MissionSection from './components/MissionSection';
import DashboardBannerSection from './components/DashboardBannerSection';
import Footer from './components/Footer';
import { ScheduleModal, VideoModal, EbookModal, LoginModal } from './components/Modals';

export function App() {
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const [ebookOpen, setEbookOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#001b29] text-white font-sans selection:bg-[#00c8f0] selection:text-[#001b29]">
      {/* Header Bar */}
      <Navbar 
        onOpenSchedule={() => setScheduleOpen(true)}
        onOpenLogin={() => setLoginOpen(true)}
      />

      {/* Main Page Content */}
      <main>
        {/* 1. Hero Section */}
        <Hero 
          onOpenSchedule={() => setScheduleOpen(true)}
          onOpenVideo={() => setVideoOpen(true)}
        />

        {/* 2. Mission Statement Section */}
        <MissionSection 
          onOpenSchedule={() => setScheduleOpen(true)}
        />

        {/* 3. Sweeping 3D Arch Curve & Dashboard Control Banner */}
        <DashboardBannerSection />
      </main>

      {/* Footer */}
      <Footer 
        onOpenSchedule={() => setScheduleOpen(true)}
        onOpenLogin={() => setLoginOpen(true)}
        onOpenEbook={() => setEbookOpen(true)}
      />

      {/* Interactive Modals */}
      <ScheduleModal 
        isOpen={scheduleOpen} 
        onClose={() => setScheduleOpen(false)} 
      />

      <VideoModal 
        isOpen={videoOpen} 
        onClose={() => setVideoOpen(false)} 
      />

      <EbookModal 
        isOpen={ebookOpen} 
        onClose={() => setEbookOpen(false)} 
      />

      <LoginModal 
        isOpen={loginOpen} 
        onClose={() => setLoginOpen(false)} 
      />
    </div>
  );
}

export default App;
