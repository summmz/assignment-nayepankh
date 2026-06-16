import React, { useState, useCallback, useEffect } from 'react';

import useDarkMode    from './hooks/useDarkMode';
import useToast       from './hooks/useToast';
import useScrollTop   from './hooks/useScrollTop';

import Navbar          from './components/Navbar';
import Hero            from './components/Hero';
import Causes          from './components/Causes';
import HowItWorks      from './components/HowItWorks';
import Impact          from './components/Impact';
import Testimonials    from './components/Testimonials';
import DonateBanner    from './components/DonateBanner';
import VolunteerSection from './components/VolunteerSection';
import AiChat          from './components/AiChat';
import Footer          from './components/Footer';
import DonateModal     from './components/DonateModal';
import CauseModal      from './components/CauseModal';
import Fireflies       from './components/Fireflies';
import { Toast, ScrollTopButton } from './components/Shared';

export default function App() {
  const { dark, toggle: toggleDark, t } = useDarkMode();
  const { toast, showToast }            = useToast();
  const [donateOpen, setDonateOpen]     = useState(false);
  const [selectedCause, setSelectedCause] = useState(null);
  const showScrollTop                   = useScrollTop();

  useEffect(() => {
    document.body.style.background = t.white;
  }, [t.white]);

  const openDonate  = useCallback(() => setDonateOpen(true),  []);
  const closeDonate = useCallback(() => setDonateOpen(false), []);

  return (
    <>
    <Fireflies dark={dark} />
    <div className={dark ? 'np-dark' : 'np-light'} style={{
      color: t.text,
      background: t.white,
      minHeight: '100vh',
      transition: 'background 0.2s, color 0.2s',
    }}>
      <Navbar
        dark={dark}
        toggleDark={toggleDark}
        t={t}
        openDonate={openDonate}
      />

      <Hero      t={t} dark={dark} openDonate={openDonate} />
      <Causes    t={t} openDonate={openDonate} onCauseClick={setSelectedCause} />
      <HowItWorks t={t} />
      <Impact />
      <Testimonials t={t} />
      <DonateBanner openDonate={openDonate} />
      <VolunteerSection t={t} />
      <AiChat    t={t} />
      <Footer    openDonate={openDonate} />
    </div>

    <DonateModal
      open={donateOpen}
      onClose={closeDonate}
      showToast={showToast}
      t={t}
    />

    <CauseModal
      open={!!selectedCause}
      onClose={() => setSelectedCause(null)}
      cause={selectedCause}
      t={t}
      openDonate={openDonate}
    />

    <Toast msg={toast.msg} visible={toast.visible} t={t} />
    <ScrollTopButton visible={showScrollTop} />
    </>
  );
}
