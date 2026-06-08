import React, { useState, useEffect } from 'react';
import axios from 'axios'; // ⚡ Import Axios for Django connection
import './bar.css';

export function BarPage({ onBack }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null); 
  const [dbBrands, setDbBrands] = useState([]); // ⚡ Live Backend Inventory Array
  const [isLoading, setIsLoading] = useState(true);

  // Booking Modal States
  const [orderModalItem, setOrderModalItem] = useState(null); // { name: '', type: 'pour'|'pack' }
  const [guestName, setGuestName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');

  // Fallback items displayed while your database populates
  const localFallbackCatalog = [
    { name: "The Golden Oak Scotch", category: "whisky", region: "Scotland", age: "25 Years", asset_class: "Prestige", is_available: true, price: 1200, img: "https://images.unsplash.com/photo-1527281400828-ac34e5899b5a?auto=format&fit=crop&w=400&q=80" },
    { name: "Macallan Amber Reserve", category: "whisky", region: "Scotland", age: "18 Years", asset_class: "Rare", is_available: true, price: 1500, img: "https://images.unsplash.com/photo-1569437019302-a25650fadc8c?auto=format&fit=crop&w=400&q=80" },
    { name: "Grey Goose VX Elite", category: "vodka", region: "France", age: "N/A", asset_class: "Premium", is_available: true, price: 850, img: "https://images.unsplash.com/photo-1550985543-f47f38aeee65?auto=format&fit=crop&w=400&q=80" },
    { name: "Patrón Gran Burdeos", category: "tequila", region: "Mexico", age: "Añejo", asset_class: "Ultra Luxury", is_available: true, price: 1800, img: "https://images.unsplash.com/photo-1516535794938-6063878f08cc?auto=format&fit=crop&w=400&q=80" },
    { name: "Hendrick's Orbium Gin", category: "gin", region: "Scotland", age: "N/A", asset_class: "Bespoke", is_available: true, price: 750, img: "https://images.unsplash.com/photo-1565694202882-9490a3de07c2?auto=format&fit=crop&w=400&q=80" },
    { name: "Dom Pérignon Vintage", category: "wine", region: "France", age: "2012 Vintage", asset_class: "Prestige Vintage", is_available: true, price: 3200, img: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=400&q=80" }
  ];

  // ⚡ FETCH INVENTORY DATA LIVE FROM DJANGO BACKEND ON MOUNT
  useEffect(() => {
    const fetchVaultInventory = async () => {
      try {
        // Querying the live filter backend endpoint
        const response = await axios.get('http://127.0.0.1:8000/api/liquor-vault/');
        
        // If the database has entries, use them; otherwise, load fallback samples
        if (response.data && response.data.length > 0) {
          setDbBrands(response.data);
        } else {
          setDbBrands(localFallbackCatalog);
        }
      } catch (error) {
        console.error("Could not fetch data from Django api/liquor-vault/:", error);
        // Load fallback catalog to keep UI beautiful even if backend is offline
        setDbBrands(localFallbackCatalog);
      } finally {
        setIsLoading(false);
      }
    };
    fetchVaultInventory();
  }, []);

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!guestName || !phoneNumber) {
      alert("Please enter your name and phone number.");
      return;
    }

    try {
      const payload = {
        guest_name: guestName,
        phone_number: phoneNumber,
        item_name: orderModalItem.name,
        order_type: orderModalItem.type
      };

      const response = await axios.post('http://127.0.0.1:8000/api/bar-orders/', payload);
      if (response.status === 201) {
        alert(`Private Lounge Booking secured for ${guestName}: ${orderModalItem.name}`);
        setGuestName('');
        setPhoneNumber('');
        setOrderModalItem(null);
      }
    } catch (error) {
      console.error("Failed to transmit bar order reservation:", error);
      alert("Could not process request on backend. Check backend status.");
    }
  };

  const fastPartyPacks = [
    { title: "Executive Lounge Package", content: "1x Single Malt + 2x Imported Craft Blends + Premium Mixers", price: "₹14,500" },
    { title: "Celebration Gala Pack", content: "2x Prestige Vintage Champagne + 1x Ultra Tequila Suite", price: "₹22,000" }
  ];

  // Filtering calculations running live on frontend query states
  const filteredBrands = dbBrands.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.region.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'all' || item.category.toLowerCase() === activeCategory.toLowerCase();
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bar-subpage-wrapper glass-card animate-sparkle">
      
      <header className="bar-navigation-header">
        <button className="bar-back-btn tactile-node" onClick={onBack}>← Return to Hub</button>
        <div className="bar-badge">Connoisseur Private Vault</div>
        <h2>THE GOLDEN VAULT</h2>
        <p className="vault-count-tag">Live Inventory Audit: <strong>{filteredBrands.length}+ International Brands Match</strong></p>
      </header>

      {/* SEARCH TERMINAL ROW WITH STANDARD COMPATIBILITY FLAGS */}
      <div className="bar-control-center">
        <input 
          type="text" 
          placeholder="🔍 Scan 600+ Global Masterpiece Casks or Regions..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="bar-live-search"
        />
        
        <div className="filter-tabs-row">
          {['all', 'whisky', 'vodka', 'tequila', 'gin', 'wine'].map((cat) => (
            <button 
              key={cat} 
              className={`filter-tab-btn tactile-node ${activeCategory === cat ? 'active-bar-tab' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <section className="party-pack-section">
        <div className="pack-title">
          <h3>⚡ Speed-Order Curated Party Packs</h3>
          <p>Instantly secure popular daily configurations for corporate banquets or VIP tables.</p>
        </div>
        <div className="pack-flex-grid">
          {fastPartyPacks.map((pack, idx) => (
            <div key={idx} className="party-pack-card glass-card animate-sparkle">
              <span className="pack-badge">DAILY FAST PASS</span>
              <h4>{pack.title}</h4>
              <p>{pack.content}</p>
              <div className="pack-footer">
                <span className="pack-price">{pack.price}</span>
                <button className="pack-order-btn tactile-node" onClick={() => setOrderModalItem({ name: pack.title, type: 'pack' })}>Instant Book Pack</button>
              </div>
            </div>
          ))}
        </div>
      </section>
 
      <section className="vault-catalog-section">
        <h3>Browse Premium Bottle Inventory</h3>
        <p className="click-instruction-tip">💡 Click any bottle image to scale it up into full details and 3D focus viewport.</p>
        
        <div className="bottle-catalog-grid">
          {filteredBrands.map((bottle, idx) => (
            <div key={idx} className="bottle-display-card glass-card animate-sparkle">
              {bottle.asset_class === "Prestige" && <span className="popular-ribbon">Top Daily Brand</span>}
              
              <div className="bottle-image-frame" onClick={() => setSelectedImage(bottle)}>
                <img src={bottle.img || "https://images.unsplash.com/photo-1527281400828-ac34e5899b5a?auto=format&fit=crop&w=400&q=80"} alt={bottle.name} className="fluid-bottle-thumbnail" />
                <div className="zoom-hover-overlay"><span>CLICK TO ZOOM 🔍</span></div>
              </div>
 
              <div className="bottle-specs-footer">
                <h4>{bottle.name}</h4>
                <p>{bottle.age !== "N/A" ? `${bottle.age} Aged` : "Reserve Bottling"} | From {bottle.region}</p>
                <div className="pour-deal-row">
                  <span className="pour-cost">₹{bottle.price || 950} / Pour</span>
                  <button className="pour-reserve-btn tactile-node" onClick={() => setOrderModalItem({ name: bottle.name, type: 'pour' })}>Order Pour</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
 
      {selectedImage && (
        <div className="big-image-spotlight-overlay" onClick={() => setSelectedImage(null)}>
          <div className="spotlight-window" onClick={(e) => e.stopPropagation()}>
            <button className="spotlight-close-btn" onClick={() => setSelectedImage(null)}>×</button>
            <div className="spotlight-layout-split">
              <div className="spotlight-image-container">
                <img src={selectedImage.img || "https://images.unsplash.com/photo-1527281400828-ac34e5899b5a?auto=format&fit=crop&w=400&q=80"} alt={selectedImage.name} className="giant-spotlight-image" />
              </div>
              <div className="spotlight-data-container">
                <span className="badge">{selectedImage.asset_class || "Vault Asset"} Checked</span>
                <h2>{selectedImage.name}</h2>
                <div className="gold-separator"></div>
                <p className="spotlight-long-desc">
                  This reserve label forms part of our elite collection. Monitored under strict temperature control, this vintage guarantees absolute flavor accuracy for high-profile gatherings and corporate events.
                </p>
                <div className="spotlight-meta-row">
                  <div className="meta-pill">Category: <strong>{selectedImage.category.toUpperCase()}</strong></div>
                  <div className="meta-pill">Origin: <strong>{selectedImage.region}</strong></div>
                </div>
                <div className="spotlight-invoice-strip">
                  <span>Price Quote:</span>
                  <strong>₹{selectedImage.price || 950} / Pour</strong>
                </div>
                <button className="cta-button solid structural-block-btn tactile-node" onClick={() => { setOrderModalItem({ name: selectedImage.name, type: 'pour' }); setSelectedImage(null); }}>
                  Confirm Reserve Pour Order
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {orderModalItem && (
        <div className="big-image-spotlight-overlay" onClick={() => setOrderModalItem(null)}>
          <div className="spotlight-window" style={{ maxWidth: '450px' }} onClick={(e) => e.stopPropagation()}>
            <button className="spotlight-close-btn" onClick={() => setOrderModalItem(null)}>×</button>
            <div className="spotlight-data-container" style={{ width: '100%', padding: '25px', boxSizing: 'border-box' }}>
              <span className="badge">Lounge Private Reserve</span>
              <h2>Book Reserve Pour</h2>
              <div className="gold-separator"></div>
              <p className="spotlight-long-desc" style={{ marginBottom: '20px' }}>
                Secure allocation for <strong>{orderModalItem.name}</strong> ({orderModalItem.type === 'pour' ? 'Single Pour' : 'VIP Package'}).
              </p>
              <form onSubmit={handlePlaceOrder}>
                <div style={{ marginBottom: '15px', textAlign: 'left' }}>
                  <label style={{ color: '#dfb73c', fontSize: '13px', display: 'block', marginBottom: '5px' }}>Guest Name</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Vikram Malhotra"
                    value={guestName} 
                    onChange={(e) => setGuestName(e.target.value)} 
                    style={{ width: '100%', padding: '12px', background: '#1c1724', border: '1px solid rgba(223, 183, 60, 0.4)', color: '#fff', borderRadius: '4px', boxSizing: 'border-box' }}
                    required
                  />
                </div>
                <div style={{ marginBottom: '20px', textAlign: 'left' }}>
                  <label style={{ color: '#dfb73c', fontSize: '13px', display: 'block', marginBottom: '5px' }}>Contact Mobile</label>
                  <input 
                    type="text" 
                    placeholder="Enter phone number"
                    value={phoneNumber} 
                    onChange={(e) => setPhoneNumber(e.target.value)} 
                    style={{ width: '100%', padding: '12px', background: '#1c1724', border: '1px solid rgba(223, 183, 60, 0.4)', color: '#fff', borderRadius: '4px', boxSizing: 'border-box' }}
                    required
                  />
                </div>
                <button type="submit" className="cta-button solid structural-block-btn tactile-node" style={{ width: '100%', display: 'block', border: 'none', background: '#dfb73c', color: '#16171d', fontWeight: 'bold', cursor: 'pointer', padding: '12px', borderRadius: '4px' }}>
                  Confirm Lounge Order
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}