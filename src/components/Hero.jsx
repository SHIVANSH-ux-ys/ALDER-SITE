import React, { useState, useRef, useEffect } from 'react';

export default function Hero({ onExploreClick, onDesignClick }) {
  const [videoSrc, setVideoSrc] = useState('');
  const [showVideo, setShowVideo] = useState(false);
  const videoRef = useRef(null);

  // Slideshow for luxurious furniture backgrounds
  const defaultSlides = [
    { image: '/images/velvet_haven.jpg', title: 'Velvet Haven' },
    { image: '/images/arc_cloud.jpg', title: 'Arc Cloud' },
    { image: '/images/arch_platform.jpg', title: 'Arch Platform' },
    { image: '/images/onyx_dining.jpg', title: 'Onyx Dining' }
  ];
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (showVideo) return; // disable slide transitions if video is running
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % defaultSlides.length);
    }, 4500); // cycle slides every 4.5 seconds
    return () => clearInterval(timer);
  }, [showVideo]);

  const handleVideoUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setVideoSrc(url);
    setShowVideo(true);
  };

  useEffect(() => {
    if (videoRef.current && videoSrc) {
      videoRef.current.load();
      videoRef.current.play().catch(() => {
        setShowVideo(false);
      });
    }
  }, [videoSrc]);

  return (
    <section className="hero" id="home">
      {/* Video Background Layer */}
      {showVideo && videoSrc ? (
        <video 
          ref={videoRef}
          className="hero__video" 
          autoPlay 
          muted 
          loop 
          playsInline
          onLoadedData={() => setShowVideo(true)}
          onError={() => setShowVideo(false)}
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      ) : (
        /* Default Luxurious Slideshow Background Layer */
        <div className="hero__fallback" style={{ background: 'var(--bg)' }}>
          {defaultSlides.map((slide, idx) => (
            <img
              key={idx}
              src={slide.image}
              alt={slide.title}
              className={`hero__slide ${currentSlide === idx ? 'active' : ''}`}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                opacity: currentSlide === idx ? 0.35 : 0,
                transition: 'opacity 1.5s cubic-bezier(0.22, 1, 0.36, 1)',
                filter: 'brightness(0.8) saturate(0.9)',
                pointerEvents: 'none'
              }}
            />
          ))}
          {/* Subtle colored blobs overlaying behind the slides to preserve the glow theme */}
          <div className="blob blob1" style={{ opacity: 0.15 }}></div>
          <div className="blob blob2" style={{ opacity: 0.15 }}></div>
        </div>
      )}
      
      {/* Dark overlay for text readability */}
      <div className="hero__overlay"></div>

      <button className="hero__vid-btn" onClick={() => document.getElementById('vidFile').click()}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="13" height="13">
          <polyline points="16 16 12 12 8 16" />
          <line x1="12" y1="12" x2="12" y2="21" />
          <path d="M20.39 18.39A5 5 0 0018 9h-1.26A8 8 0 103 16.3" />
        </svg>
        Upload Custom Video
      </button>
      <input 
        type="file" 
        id="vidFile" 
        accept="video/*" 
        style={{ display: 'none' }} 
        onChange={handleVideoUpload} 
      />

      <div className="hero__content">
        <div className="hero__badge">✦ New Collection 2025</div>
        <h1 className="hero__title">
          <span className="d0">Live In</span>
          <span className="d1">Beautiful</span>
          <span className="d2">Spaces.</span>
        </h1>
        <p className="hero__sub">Furniture that tells your story — designed for the generation that refuses to compromise on style.</p>
        <div className="hero__cta">
          <button onClick={onExploreClick} className="btn btn-light">Explore Collection</button>
          <button onClick={onDesignClick} className="btn btn-ghost">Design Your Room →</button>
        </div>
      </div>
      
      <div className="hero__scroll">
        <span>Scroll</span>
        <div className="hero__scroll-line"></div>
      </div>
      
      <div className="hero__stats">
        <div className="hero__stat">
          <strong>2,400+</strong>
          <span>Designs</span>
        </div>
        <div className="hero__stat-div"></div>
        <div className="hero__stat">
          <strong>140k+</strong>
          <span>Happy Homes</span>
        </div>
        <div className="hero__stat-div"></div>
        <div className="hero__stat">
          <strong>50+</strong>
          <span>Designers</span>
        </div>
      </div>
    </section>
  );
}
