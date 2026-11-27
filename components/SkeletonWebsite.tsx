'use client';

import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import Navbar from './Navbar';
import HeroSection from './HeroSection';
import AboutSection from './AboutSection';
import PerformancesSection from './PerformancesSection';
import FeaturedTronSection from './FeaturedTronSection';
import GallerySection from './GallerySection';
import WhyChooseSection from './WhyChooseSection';
import BookingSection from './BookingSection';
import Footer from './Footer';
import VideoModal from './VideoModal';
import LightboxModal from './LightboxModal';
import TronDetailsModal from './TronDetailsModal';
import { GALLERY_ITEMS, type PerformanceItem } from '@/lib/crew-data';
import { getNextGalleryIndex, getPrevGalleryIndex } from '@/lib/booking-validation';

export default function SkeletonWebsite() {
  const [activeVideo, setActiveVideo] = useState<PerformanceItem | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [tronDetailsOpen, setTronDetailsOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#040406] text-slate-100">
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <PerformancesSection onWatchVideo={(item) => setActiveVideo(item)} />
          <FeaturedTronSection
            onWatchVideo={(item) => setActiveVideo(item)}
            onKnowMore={() => setTronDetailsOpen(true)}
          />
          <GallerySection onSelectImage={(idx) => setLightboxIndex(idx)} />
          <WhyChooseSection />
          <BookingSection />
        </main>
        <Footer />

        <VideoModal
          performance={activeVideo}
          onClose={() => setActiveVideo(null)}
        />

        <LightboxModal
          items={GALLERY_ITEMS}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={() =>
            setLightboxIndex((prev) =>
              prev === null ? null : getPrevGalleryIndex(prev, GALLERY_ITEMS.length)
            )
          }
          onNext={() =>
            setLightboxIndex((prev) =>
              prev === null ? null : getNextGalleryIndex(prev, GALLERY_ITEMS.length)
            )
          }
        />

        <TronDetailsModal
          open={tronDetailsOpen}
          onClose={() => setTronDetailsOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
