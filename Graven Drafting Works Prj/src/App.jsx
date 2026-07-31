import { useRef } from 'react';
import Navbar from './components/Navbar';
import ScrollRail from './components/ScrollRail';
import { BlueprintGrid, ReadabilityScrim, GrainOverlay } from './components/SceneOverlays';
import Hero from './components/Hero';
import Beat from './components/Beat';
import Footer from './components/Footer';
import { useVideoScrub } from './hooks/useVideoScrub';
import { BEATS, VIDEO_URL } from './data';

function App() {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const progress = useVideoScrub(containerRef, videoRef);

  return (
    <div className="bg-[#0c0f13] min-h-screen">
      <Navbar />
      <ScrollRail progress={progress} />
      <GrainOverlay />

      <section ref={containerRef} className="relative h-[360vh] md:h-[500vh]">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <video
            ref={videoRef}
            src={VIDEO_URL}
            muted
            playsInline
            preload="auto"
            crossOrigin="anonymous"
            className="absolute inset-0 z-0 w-full h-full object-cover"
          />

          <BlueprintGrid />
          <ReadabilityScrim />

          <Hero progress={progress} />
          {BEATS.map((beat) => (
            <Beat key={beat.id} beat={beat} progress={progress} />
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default App;
