import React, { useState } from 'react';
import axios from 'axios'; // ⚡ Import HTTP Client for Backend Integration
import './rest.css';

export function RestaurantPage({ onBack }) {
  const [activeTab, setActiveTab] = useState('starters');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDish, setSelectedDish] = useState(null); 
  const [trayCount, setTrayCount] = useState(0);
  const [orderedItems, setOrderedItems] = useState({});
  
  // Input tracking states for Backend capture
  const [reservation, setReservation] = useState({ name: '', guests: '2', phone: '', date: '' });
  const [reserved, setReserved] = useState(false);

  const premiumSpotlight = [
    { name: "Nagpuri Tarri Poha Arancini", price: "₹210", img: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&w=400&q=80", desc: "Crispy fried flattened-rice blocks stuffed with speedy chana tarri cores." },
    { name: "Saoji Spiced Paneer Tikka", price: "₹340", img: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=400&q=80", desc: "Cottage cheese cubes drenched in authentic dark-braised Saoji masalas." },
    { name: "Authentic Saoji Paneer Handi", price: "₹420", img: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=400&q=80", desc: "Slow-simmered black pepper and clove gravy with soft paneer." },
    { name: "Nagpuri Patodi Rassa", price: "₹320", img: "https://images.unsplash.com/photo-1547825407-2d060104b7f8?auto=format&fit=crop&w=400&q=80", desc: "Gram-flour savory cakes simmered in a roaring hot coconut gravy." },
    { name: "Spiced Santra Mastani Slush", price: "₹190", img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=400&q=80", desc: "Creamy vanilla layers paired with local Nagpur orange pulp." },
    { name: "Kothimbir Vadi Strips", price: "₹180", img: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=400&q=80", desc: "Crispy fried savory cilantro cake sticks." },
    { name: "Varhadi Baingan Bharta", price: "₹290", img: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=400&q=80", desc: "Smoked clay-oven eggplants mashed with cold-pressed peanut oil." },
    { name: "Nagpur Orange Blossom Cooler", price: "₹140", img: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?auto=format&fit=crop&w=400&q=80", desc: "Fresh local oranges muddled with mint leaves and club soda." },
    { name: "Shrikhand Artisanal Scoop", price: "₹160", img: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=400&q=80", desc: "Thick strained saffron-cardamom yogurt frozen sweet scoops." },
    { name: "Puran Poli with Desi Ghee", price: "₹150", img: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=400&q=80", desc: "Sweet chana-dal stuffed flatbread slathered in warm ghee." }
  ];

  const bulkLedger = {
    starters: [
      { name: "Batata Vada Popper", price: "₹120" }, { name: "Sabudana Vada Crisp", price: "₹140" },
      { name: "Spiced Masala Papad", price: "₹60" }, { name: "Onion Bhaji Cask", price: "₹110" },
      { name: "Chili Garlic Mushroom", price: "₹260" }, { name: "Hara Bhara Kebab", price: "₹240" },
      { name: "Paneer 65 Nagpur Style", price: "₹290" }, { name: "Crispy Veg Salt & Pepper", price: "₹230" },
      { name: "Veg Spring Rolls", price: "₹210" }, { name: "Fried Garlic Chana", price: "₹130" },
      { name: "Gobi Manchurian Dry", price: "₹180" }, { name: "Baby Corn Salt & Pepper", price: "₹220" },
      { name: "Cheese Corn Balls", price: "₹240" }, { name: "Paneer Chilli Dry", price: "₹280" },
      { name: "Veg Seekh Kebab", price: "₹250" }, { name: "Crispy Fried Corn", price: "₹190" },
      { name: "Mushroom Duplex", price: "₹270" }, { name: "Soya Chaap Tikka", price: "₹240" },
      { name: "Stuffed Potato Skins", price: "₹210" }, { name: "Veg Lollipop", price: "₹200" },
      { name: "Paneer Thread Rolls", price: "₹290" }, { name: "Dragon Paneer", price: "₹280" },
      { name: "Crispy Lotus Stem", price: "₹260" }, { name: "Schezwan Paneer Dry", price: "₹280" },
      { name: "Tandoori Veg Platter", price: "₹420" }
    ],
    mains: [
      { name: "Saoji Veg Kolhapuri", price: "₹310" }, { name: "Varhadi Aloo Jeera", price: "₹210" },
      { name: "Dal Tadka Vidarbha", price: "₹240" }, { name: "Dal Khichdi with Ghee", price: "₹260" },
      { name: "Paneer Butter Masala", price: "₹360" }, { name: "Veg Handi Deewani", price: "₹330" },
      { name: "Mutter Paneer Curry", price: "₹310" }, { name: "Jeera Rice Bowl", price: "₹160" },
      { name: "Steamed Basmati Rice", price: "₹140" }, { name: "Chapati / Roti Cask", price: "₹30" },
      { name: "Saoji Paneer Masala", price: "₹350" }, { name: "Veg Kadhai Premium", price: "₹290" },
      { name: "Mushroom Masala", price: "₹320" }, { name: "Baingan Bharta Varhadi", price: "₹250" },
      { name: "Malai Kofta", price: "₹360" }, { name: "Mix Veg Curry", price: "₹270" },
      { name: "Kadhai Paneer", price: "₹340" }, { name: "Paneer Bhurji", price: "₹380" },
      { name: "Soya Chaap Masala", price: "₹290" }, { name: "Dal Makhani Classic", price: "₹280" },
      { name: "Veg Biryani with Raita", price: "₹320" }, { name: "Paneer Tikka Biryani", price: "₹360" },
      { name: "Butter Naan Basket", price: "₹60" }, { name: "Garlic Naan", price: "₹70" },
      { name: "Laccha Paratha", price: "₹50" }
    ],
    colddrinks: [
      { name: "Mineral Water Aqua", price: "₹40" }, { name: "Fresh Lime Soda Fizz", price: "₹90" },
      { name: "Spiced Kokum Sharbat", price: "₹110" }, { name: "Sweet Mango Lassi", price: "₹130" },
      { name: "Chilled Coca Cola Can", price: "₹70" }, { name: "Thums Up Bold Cola", price: "₹70" },
      { name: "Sprite Lemon Drink", price: "₹70" }, { name: "Cold Brew Iced Coffee", price: "₹160" },
      { name: "Solkadhi Premium", price: "₹100" }, { name: "Buttermilk / Chaas", price: "₹60" },
      { name: "Jaljeera Cooler", price: "₹80" }, { name: "Nagpur Orange Juice", price: "₹120" },
      { name: "Virgin Mojito", price: "₹150" }, { name: "Blue Lagoon Mocktail", price: "₹160" },
      { name: "Fruit Punch", price: "₹180" }, { name: "Chocolate Milkshake", price: "₹160" },
      { name: "Strawberry Shake", price: "₹150" }, { name: "Cold Coffee with Ice Cream", price: "₹180" },
      { name: "Fanta Orange Can", price: "₹70" }, { name: "Red Bull Energy Can", price: "₹150" },
      { name: "Club Soda Can", price: "₹50" }, { name: "Pineapple Mocktail", price: "₹140" },
      { name: "Cranberry Fizz", price: "₹150" }, { name: "Ginger Ale", price: "₹90" },
      { name: "Tonic Water Can", price: "₹80" }
    ],
    icecream: [
      { name: "Vanilla Bean Classic", price: "₹90" }, { name: "Premium Mango Pulp Scoop", price: "₹120" },
      { name: "Anjeer Badam Kulfi", price: "₹140" }, { name: "Chocolate Fudge Mud", price: "₹150" },
      { name: "Kesar Pista Slice", price: "₹130" }, { name: "Cassatta Cake Slice", price: "₹180" },
      { name: "Sizzling Brownie with Vanilla", price: "₹240" }, { name: "Gulab Jamun (2 Pcs)", price: "₹80" },
      { name: "Shahi Tukda", price: "₹140" }, { name: "Rasmalai (2 Pcs)", price: "₹100" },
      { name: "Butterscotch Delight Scoop", price: "₹100" }, { name: "Strawberry Ripple", price: "₹95" },
      { name: "Belgian Chocolate Scoop", price: "₹140" }, { name: "Black Forest Pastry", price: "₹120" },
      { name: "Red Velvet Slice", price: "₹140" }, { name: "Rabdi Angoori", price: "₹160" },
      { name: "Moong Dal Halwa", price: "₹130" }, { name: "Gajar Halwa (Seasonal)", price: "₹140" },
      { name: "Sitaphal Kulfi", price: "₹120" }, { name: "Mango Rabdi", price: "₹150" },
      { name: "Paan Kulfi", price: "₹110" }, { name: "Death By Chocolate", price: "₹260" },
      { name: "Pineapple Pastry", price: "₹100" }, { name: "Choco Lava Cake", price: "₹160" },
      { name: "Kulfi Falooda Premium", price: "₹180" }
    ]
  };

  const handleAddOrder = (dishName) => {
    setTrayCount(prev => prev + 1);
    setOrderedItems(prev => {
      const updated = { ...prev };
      updated[dishName] = (updated[dishName] || 0) + 1;
      return updated;
    });
  };

  // ⚡ AXIOS SUBMISSION ROUTINE TO DJANGO DATABASE
  const handleTransmitReservation = async () => {
    try {
      const orderSummaryString = Object.entries(orderedItems)
        .map(([dish, count]) => `${dish} (x${count})`)
        .join(', ');

      const payload = {
        guest_name: reservation.name,
        total_covers: reservation.guests,
        phone_number: reservation.phone,
        target_date: reservation.date, // Must be formatted as YYYY-MM-DD from the input picker
        ordered_items: orderSummaryString
      };

      // CRITICAL: Notice the slash '/' at the absolute end to avoid DRF redirection loops
      const response = await axios.post('http://127.0.0.1:8000/api/restaurant-reservations/', payload);
      
      if (response.status === 201) {
        setReserved(true);
        alert(`Reservation Secured Successfully for ${reservation.name}!`);
        // Reset tray and ordered items
        setTrayCount(0);
        setOrderedItems({});
      }
    } catch (error) {
      console.error("Backend transmission failed:", error);
      alert("Could not communicate with the Django database. Make sure your server is running on port 8000.");
    }
  };

  const filteredLedger = bulkLedger[activeTab].filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="rest-container">
      
      <header className="rest-header">
        <button className="rest-exit-btn" onClick={onBack}>← Return to Hub</button>
        <div className="tray-counter-badge">📥 Active Order Count: <strong>{trayCount} Items</strong></div>
        <h2>THE GOLDEN CULINARY</h2>
        <p className="rest-subtitle">Nagpur & Saoji Fusion Hub — 100+ Menu Options Active</p>
      </header>

      <section className="spotlight-carousel-section">
        <h3>🔥 Today's 10 Premium Masterpieces</h3>
        <div className="spotlight-cards-row">
          {premiumSpotlight.map((dish, idx) => (
            <div key={idx} className="compact-premium-card">
              <div className="compact-image-frame" onClick={() => setSelectedDish(dish)}>
                <img src={dish.img} alt={dish.name} className="compact-dish-img" />
                <div className="compact-zoom-tag">ZOOM 🔍</div>
              </div>
              <div className="compact-card-details">
                <h4>{dish.name}</h4>
                <div className="compact-action-footer">
                  <span className="gold-price-text">{dish.price}</span>
                  <button className="rest-gold-action-btn" onClick={() => handleAddOrder(dish.name)}>Add +</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="rest-workspace-grid">
        
        <div className="rest-menu-feed">
          <div className="ledger-controls-wrapper">
            <h3>📖 Explore 100+ Menu Options</h3>
            <input 
              type="text" 
              placeholder="🔍 Filter ledger items instantly..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="rest-search-bar"
            />
            
            <div className="rest-tabs-row">
              {[
                { id: 'starters', label: 'Starters', count: bulkLedger.starters.length },
                { id: 'mains', label: 'Mains', count: bulkLedger.mains.length },
                { id: 'colddrinks', label: 'Cold Drinks', count: bulkLedger.colddrinks.length },
                { id: 'icecream', label: 'Desserts', count: bulkLedger.icecream.length }
              ].map((cat) => (
                <button 
                  key={cat.id} 
                  className={`rest-tab-trigger ${activeTab === cat.id ? 'active-culinary-tab' : ''}`}
                  onClick={() => { setActiveTab(cat.id); setSearchQuery(''); }}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                >
                  {cat.label.toUpperCase()} <span style={{ fontSize: '10px', opacity: 0.8, background: activeTab === cat.id ? '#dfb73c' : 'rgba(255,255,255,0.1)', color: activeTab === cat.id ? '#16171d' : '#fff', padding: '2px 6px', borderRadius: '10px', fontWeight: 'bold' }}>{cat.count}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="text-ledger-list-matrix">
            {filteredLedger.map((item, idx) => (
              <div key={idx} className="ledger-item-strip">
                <div className="ledger-meta-info">
                  <span className="bullet-indicator">♦</span>
                  <h4>{item.name}</h4>
                </div>
                <div className="ledger-action-side">
                  <span className="ledger-price">{item.price}</span>
                  <button className="rest-gold-action-btn miniature-btn" onClick={() => handleAddOrder(item.name)}>Add to Order</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RESERVATION SIDEBAR INTERFACE */}
        <div className="rest-booking-panel-sticky premium-styled-card">
          <h3>Secure Grand Dinner Cover</h3>
          <div className="rest-gold-line"></div>
          <p className="rest-panel-desc">Directly communicate guest counts and target dining periods with our hospitality managers.</p>

          <div className="rest-field-group">
            <label>Primary Guest Name</label>
            <input 
              type="text" 
              placeholder="e.g. Om Sayankar" 
              value={reservation.name} 
              onChange={(e) => setReservation({...reservation, name: e.target.value})} 
              className="rest-input" 
            />
          </div>

          <div className="rest-field-group">
            <label>Total Cover Seats</label>
            <select 
              value={reservation.guests} 
              onChange={(e) => setReservation({...reservation, guests: e.target.value})} 
              className="rest-select"
            >
              <option value="2">2 Covers (Standard Table)</option>
              <option value="4">4 Covers (Family Table Layout)</option>
              <option value="6">6 Covers (Premium Feast Alignment)</option>
              <option value="12">12+ Covers (Corporate Banquet Suite)</option>
            </select>
          </div>

          <div className="rest-field-group">
            <label>Contact Verification Number</label>
            <input 
              type="text" 
              placeholder="Enter 10-digit mobile number" 
              value={reservation.phone} 
              onChange={(e) => setReservation({...reservation, phone: e.target.value})} 
              className="rest-input" 
            />
          </div>

          <div className="rest-field-group">
            <label>Target Dinner Period Date</label>
            <input 
              type="date" 
              value={reservation.date} 
              onChange={(e) => setReservation({...reservation, date: e.target.value})} 
              className="rest-date" 
            />
          </div>

          {trayCount > 0 && (
            <div className="ordered-items-summary" style={{ margin: '20px 0 15px', padding: '15px', background: 'rgba(20, 18, 26, 0.4)', border: '1px solid rgba(223,183,60,0.2)', borderRadius: '6px' }}>
              <h4 style={{ margin: '0 0 10px', color: '#dfb73c', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Pre-ordered Items ({trayCount})</h4>
              <ul style={{ margin: 0, padding: 0, listStyle: 'none', maxHeight: '150px', overflowY: 'auto', textAlign: 'left' }}>
                {Object.entries(orderedItems).map(([dish, count]) => (
                  <li key={dish} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px', padding: '6px 0', borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                    <span style={{ color: '#fff' }}>{dish} <strong style={{ color: '#dfb73c' }}>x{count}</strong></span>
                    <button 
                      type="button" 
                      onClick={() => {
                        setTrayCount(prev => prev - count);
                        setOrderedItems(prev => {
                          const updated = { ...prev };
                          delete updated[dish];
                          return updated;
                        });
                      }}
                      style={{ background: 'transparent', border: 'none', color: '#ff6b6b', cursor: 'pointer', padding: '0 4px', fontSize: '11px', textTransform: 'uppercase', fontWeight: 'bold' }}
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <button 
            className="rest-submit-btn-gold" 
            onClick={handleTransmitReservation} 
            disabled={!reservation.name || !reservation.phone || !reservation.date}
          >
            {reserved ? "✓ Table Hold Transmitted" : "Transmit Table Hold Secure"}
          </button>
        </div>

      </div>

      {selectedDish && (
        <div className="rest-spotlight-overlay" onClick={() => setSelectedDish(null)}>
          <div className="rest-spotlight-modal rest-window-border" onClick={(e) => e.stopPropagation()}>
            <button className="rest-modal-close" onClick={() => setSelectedDish(null)}>×</button>
            <div className="rest-modal-split">
              <div className="rest-modal-media">
                <img src={selectedDish.img} alt={selectedDish.name} className="rest-modal-img" />
              </div>
              <div className="rest-modal-info">
                <span className="rest-pill-badge">Spotlight Delicacy</span>
                <h2>{selectedDish.name}</h2>
                <div className="rest-gold-line"></div>
                <p className="rest-modal-long-desc">{selectedDish.desc}</p>
                <div className="rest-modal-invoice-strip">
                  <span>Menu Valuation:</span>
                  <strong>{selectedDish.price}</strong>
                </div>
                <button className="rest-submit-btn-gold" onClick={() => { handleAddOrder(selectedDish.name); setSelectedDish(null); }}>Add This Dish to Order Request</button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}