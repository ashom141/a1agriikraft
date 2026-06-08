import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import InteractiveMesh from './InteractiveMesh'; 
import { LawnPage } from './LawnPage';
import { RestaurantPage } from './RestaurantPage';
import { BarPage } from './BarPage';
import AdminDashboard from './AdminDashboard';
import './App.css';

// ⚡ FIXED: Adjusted to Named Exports to resolve Vite's default bundle import crash
import { Navbar } from './components/Navbar.jsx';
import { Footer } from './components/Footer.jsx';

import './components/Navbar.css';
import './components/Footer.css';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const leftLineRef = useRef(null);
  const rightLineRef = useRef(null);
  const mainTitleRef = useRef(null);
  const characterRef = useRef(null);
  
  const [currentPage, setCurrentPage] = useState('hub'); 

  useEffect(() => {
    if (currentPage !== 'hub') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    gsap.fromTo(mainTitleRef.current, { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: "power2.out" });

    const handleScroll = () => {
      const scrollPos = window.scrollY;
      const windowHeight = window.innerHeight;
      const progress = Math.min(scrollPos / windowHeight, 1);
      if (mainTitleRef.current) {
        mainTitleRef.current.style.transform = `translateY(${-scrollPos * 0.35}px) scale(${1 + progress * 0.4})`;
        mainTitleRef.current.style.opacity = 1 - progress * 1.8;
      }
      if (characterRef.current) {
        characterRef.current.style.transform = `translateY(${(1 - progress) * 80}px) scale(${0.9 + progress * 0.1})`;
        characterRef.current.style.opacity = progress > 0.05 ? (1 - progress) * 0.85 : progress * 6;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    const animateRail = (pathRef) => {
      const path = pathRef.current;
      if (!path) return;
      const length = path.getTotalLength();
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
      gsap.to(path, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: ".site-wrapper", start: "top top", end: "bottom bottom", scrub: 0.3 } });
    };
    animateRail(leftLineRef); animateRail(rightLineRef);

    gsap.utils.toArray('.timeline-row, .showcase-card').forEach((el) => {
      gsap.fromTo(el, { opacity: 0, y: 35 }, { opacity: 1, y: 0, duration: 0.5, scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none reverse' } });
    });

    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentPage]);

  // 🛡️ View Layer Router Configuration Switchboards
  if (currentPage === 'lawn') return <div className="site-wrapper lawn-theme-bg"><LawnPage onBack={() => setCurrentPage('hub')} /></div>;
  if (currentPage === 'restaurant') return <div className="site-wrapper restaurant-theme-bg"><RestaurantPage onBack={() => setCurrentPage('hub')} /></div>;
  if (currentPage === 'bar') return <div className="site-wrapper bar-theme-bg"><BarPage onBack={() => setCurrentPage('hub')} /></div>;
  if (currentPage === 'admin') return <div className="admin-theme-bg" style={{ width: '100%', minHeight: '100vh', background: '#0d0c11' }}><AdminDashboard onBack={() => setCurrentPage('hub')} /></div>;

  return (
    <div className="site-wrapper">
      <InteractiveMesh />

      {/* Parallel Side Rail Vectors */}
      <div className="edge-line-container left-edge"><svg viewBox="0 0 100 100" preserveAspectRatio="none" className="edge-svg"><path d="M50,0 L50,100" className="edge-bg-line" vectorEffect="non-scaling-stroke" /><path ref={leftLineRef} d="M50,0 L50,100" className="edge-active-line" vectorEffect="non-scaling-stroke" /></svg></div>
      <div className="edge-line-container right-edge"><svg viewBox="0 0 100 100" preserveAspectRatio="none" className="edge-svg"><path d="M50,0 L50,100" className="edge-bg-line" vectorEffect="non-scaling-stroke" /><path ref={rightLineRef} d="M50,0 L50,100" className="edge-active-line" vectorEffect="non-scaling-stroke" /></svg></div>

      <Navbar onNavigate={setCurrentPage} currentView={currentPage} />

      {/* Cinematic Spotlight Introduction */}
      <section className="landing-intro-stage">
        <div className="intro-depth-container">
          <div ref={mainTitleRef} className="cinematic-title-block">
            <h3><span className="mini-intro-tag">Welcome To</span></h3>
            <div className="giant-headline-wrapper">
              <h1 className="giant-display-text dynamic-color-glow">GOLDEN GROUP OF WARORA</h1>
              <div className="headline-gold-underline flashing-rail"></div>
            </div>
            <div className="scroll-indicator-arrow">↓ Scroll to Enter Depth ↓</div>
          </div>
          <div ref={characterRef} className="ai-motion-character-mesh" style={{ opacity: 0 }}><svg viewBox="0 0 100 100" className="character-silhouette-svg"><path d="M50,20 C53,20 55,18 55,15 C55,12 53,10 50,10 C47,10 45,12 45,15 C45,18 47,20 50,20 Z" fill="#dfb73c" /><path d="M48,22 L52,22 L56,38 L65,48 L62,51 L54,41 L51,55 L58,72 L54,74 L47,58 L45,40 L38,45 L32,40 L35,35 L44,32 Z" fill="#ffffff" /><path d="M47,58 L38,75 L34,73 L43,55 Z" fill="#dfb73c" opacity="0.8" /></svg><div className="character-glow-platform"></div></div>
        </div>
      </section>

      {/* Core Infrastructure Pipeline Trackers */}
      <div id="portfolio" className="tracker-container">
        <div className="timeline-row left-aligned">
          <div className="content-card">
            <span className="card-index">01</span><span className="tag industrial-tag">Infrastructure Division</span>
            <h2>High-Durability Highways & Arterial Roads</h2>
            <p className="medium-text">Specializing in heavy-grade industrial asphalt paving, excavation layouts, and cross-section grading built under **GOLDEN GROUP** specs.</p>
            <div className="card-footer-buttons">
              <button className="card-action-btn highlight-gold" onClick={() => alert('Loading Performance Records...')}>Project Metrics</button>
              <button className="card-action-btn structural" onClick={() => alert('Opening Technical Blueprints...')}>Data Sheets</button>
            </div>
          </div>
          <div className="empty-space-balancer"></div>
        </div>

        <div className="timeline-row right-aligned">
          <div className="empty-space-balancer"></div>
          <div className="content-card">
            <span className="card-index">02</span><span className="tag industrial-tag">Mass Transit Division</span>
            <h2>Railway Network Corridors</h2>
            <p className="medium-text">Execution of full-scale cross-regional heavy rail track installation, tracking alignments, and freight terminal link-ups monitored by **GOLDEN GROUP**.</p>
            <div className="card-footer-buttons">
              <button className="card-action-btn highlight-gold" onClick={() => alert('Opening Route Alignment Planners...')}>View Corridors</button>
              <button className="card-action-btn structural" onClick={() => alert('Opening Active Procurement...')}>Tender Status</button>
            </div>
          </div>
        </div>

        <div className="timeline-row left-aligned">
          <div className="content-card">
            <span className="card-index">03</span><span className="tag civil-tag">Civil Tenders Division</span>
            <h2>Government Procurement Tenders</h2>
            <p className="medium-text">Fulfilling corporate municipal development infrastructure requirements, local drainage canal expansions, and public structural contracts backed by **GOLDEN GROUP** operational precision.</p>
            <div className="card-footer-buttons">
              <button className="card-action-btn highlight-gold" onClick={() => alert('Opening Live Bidding Portal...')}>Review Active Bids</button>
              <button className="card-action-btn structural" onClick={() => alert('Loading Allocation Ledger...')}>Allocations</button>
            </div>
          </div>
          <div className="empty-space-balancer"></div>
        </div>
      </div>

      {/* Commercial Hospitality Modules Showcase */}
      <div id="hospitality" className="interactive-hub-section">
        <div className="section-title-wrapper">
          <span className="badge">Premium Commercial Portfolios</span>
          <h2>Luxury Hospitality & Hospitality Venues</h2>
        </div>

        <div className="showcase-grid">
          <div className="showcase-card" onClick={() => setCurrentPage('restaurant')}>
            <div className="card-image-placeholder restaurant-bg"><div className="image-overlay-glow"></div><span className="hub-tag">Fine Dining</span></div>
            <div className="hub-card-details">
              <h3>The Golden Culinary Restaurant</h3>
              <p className="small-para-text">Experience signature menus and high-end dining services tailored for premium corporate banquets.</p>
              <button className="cta-button mini">View Menu & Book Table</button>
            </div>
          </div>

          <div className="showcase-card" onClick={() => setCurrentPage('lawn')}>
            <div className="card-image-placeholder lawn-bg"><div className="image-overlay-glow"></div><span className="hub-tag">Premium Venue</span></div>
            <div className="hub-card-details">
              <h3>Royal Golden Lawn & Luxury Banquets</h3>
              <p className="small-para-text">Explore high-capacity wedding event galleries, variable suite counts, and customized event pricing sheets.</p>
              <button className="cta-button mini">Calculate Event Cost</button>
            </div>
          </div>

          <div className="showcase-card" onClick={() => setCurrentPage('bar')}>
            <div className="card-image-placeholder restaurant-bg" style={{filter: 'hue-rotate(45deg)'}}><div className="image-overlay-glow"></div><span className="hub-tag">Premium Lounge</span></div>
            <div className="hub-card-details">
              <h3>The Golden Vault Bar & Lounge</h3>
              <p className="small-para-text">Audit our comprehensive luxury reserve bar housing over 600+ premium international import labels.</p>
              <button className="cta-button mini">Browse Vault Labels</button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}