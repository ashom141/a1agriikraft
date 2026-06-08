import React, { useState } from 'react';
import axios from 'axios'; // ⚡ Import Axios for Django Database connection
import './lawn.css';

export function LawnPage({ onBack }) {
  const [guestName, setGuestName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventType, setEventType] = useState('birthday');
  const [guestCount, setGuestCount] = useState(100);
  const [isAC, setIsAC] = useState(true);
  const [rooms, setRooms] = useState(2);
  const [isBooked, setIsBooked] = useState(false);
  const [selectedGalleryImg, setSelectedGalleryImg] = useState(null);

  // Real-time calculation parameters
  const baseRates = { birthday: 30000, engagement: 50000, marriage: 150000, other: 40000 };
  const basePrice = baseRates[eventType];
  const acSurcharge = isAC ? 15000 : 0;
  const guestCost = guestCount * 50;
  const roomCost = rooms * 2500; 
  const estimatedTotal = basePrice + acSurcharge + guestCost + roomCost;

  const venueGallery = [
    { title: "Grand Canopy Stage", label: "Premium Floral Setup", img: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=600&q=80" },
    { title: "Indoor Banquet Hall", label: "Acoustic AC Seating", img: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=600&q=80" },
    { title: "Illuminated Lawn Walkway", label: "Neon Evening Light path", img: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=600&q=80" }
  ];

  // ⚡ AXIOS TRANSMISSION ROUTINE FOR LAWN CONTRACTS
  const handleLockContract = async () => {
    if (!guestName || !phoneNumber || !eventDate) {
      alert("Please enter guest name, phone number, and event date.");
      return;
    }

    try {
      const payload = {
        guest_name: guestName,
        phone_number: phoneNumber,
        event_date: eventDate,
        event_type: eventType,
        guest_count: guestCount,
        is_ac: isAC,
        rooms_allotted: rooms,
        estimated_total: estimatedTotal // Submits the calculated float pricing matrix directly
      };

      // Crucial trailing slash '/' to prevent 404 errors or route loops
      const response = await axios.post('http://127.0.0.1:8000/api/lawn-bookings/', payload);
      
      if (response.status === 201) {
        setIsBooked(true);
        alert(`Booking Contract Secured for ${guestName}!`);
      }
    } catch (error) {
      console.error("Lawn API stream execution failure:", error);
      alert("Failed to connect to backend server channels. Confirm your Django terminal status!");
    }
  };

  return (
    <div className="lawn-container glass-card animate-sparkle">
      
      <header className="lawn-header">
        <button className="lawn-exit-btn tactile-node" onClick={onBack}>← Return to Hub</button>
        <div style={{ marginTop: '15px' }}><span className="lawn-pill-badge">Hospitality Elite Division</span></div>
        <h2>ROYAL GOLDEN LAWN</h2>
        <p className="lawn-subtitle">Premium Celebration Spaces & Luxury Banquets — Warora</p>
      </header>

      <div className="lawn-workspace-grid">
        
        <div className="lawn-media-feed-side">
          <div className="lawn-media-card elite-shadow glass-card animate-sparkle">
            <img src="https://images.unsplash.com/photo-1545232979-8bf34eb9757b?auto=format&fit=crop&w=900&q=80" alt="Royal Golden Lawn" className="lawn-hero-img-asset" />
            <div className="lawn-media-overlay">
              <h4>Grand 40,000 sq.ft. Celebration Arena</h4>
              <p>Manicured luxury green turf integrated with centralized high-capacity acoustic indoor banquet setups.</p>
            </div>
          </div>

          <div className="lawn-gallery-section">
            <h3>📷 Tap to Inspect Venue Structures</h3>
            <div className="lawn-gallery-flex-grid">
              {venueGallery.map((item, idx) => (
                <div key={idx} className="lawn-gallery-box glow-hover glass-card animate-sparkle" onClick={() => setSelectedGalleryImg(item)}>
                  <img src={item.img} alt={item.title} className="lawn-gallery-thumb" />
                  <div className="lawn-gallery-overlay-tag">
                    <h5>{item.title}</h5>
                    <span>{item.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* INTERACTIVE VENUE CONFIGURATOR PANEL */}
        <div className="lawn-booking-panel elite-shadow-gold glass-card animate-sparkle">
          <h3>Configure Event Specifications</h3>
          <div className="lawn-gold-line"></div>
          <p className="lawn-panel-desc">Modify your arrangement tiers below to calculate contract valuation scores instantly.</p>

          <div className="lawn-field-group">
            <label>Primary Guest Name</label>
            <input 
              type="text" 
              placeholder="e.g. Om Sayankar" 
              value={guestName} 
              onChange={(e) => setGuestName(e.target.value)} 
              className="lawn-select-input"
              style={{ background: '#1c1724', color: '#fff', border: '1px solid rgba(223, 183, 60, 0.4)' }}
            />
          </div>

          <div className="lawn-field-group">
            <label>Contact Verification Number</label>
            <input 
              type="text" 
              placeholder="Enter mobile number" 
              value={phoneNumber} 
              onChange={(e) => setPhoneNumber(e.target.value)} 
              className="lawn-select-input"
              style={{ background: '#1c1724', color: '#fff', border: '1px solid rgba(223, 183, 60, 0.4)' }}
            />
          </div>

          <div className="lawn-field-group">
            <label>Target Event Date</label>
            <input 
              type="date" 
              value={eventDate} 
              onChange={(e) => setEventDate(e.target.value)} 
              className="lawn-select-input"
              style={{ background: '#1c1724', color: '#fff', border: '1px solid rgba(223, 183, 60, 0.4)' }}
            />
          </div>

          <div className="lawn-field-group">
            <label>Event Type Classification</label>
            <select value={eventType} onChange={(e) => setEventType(e.target.value)} className="lawn-select-input">
              <option value="birthday">Birthday Celebration (Starts ₹30,000)</option>
              <option value="engagement">Engagement Ceremony (Starts ₹50,000)</option>
              <option value="marriage">Grand Marriage / Wedding (Starts ₹1,50,000)</option>
              <option value="other">Custom Event / Gathering (Starts ₹40,000)</option>
            </select>
          </div>

          <div className="lawn-field-group">
            <label>Estimated Attendance: <strong>{guestCount} Guests</strong></label>
            <input type="range" min="50" max="1500" step="50" value={guestCount} onChange={(e) => setGuestCount(parseInt(e.target.value))} className="lawn-range-slider" />
          </div>

          <div className="lawn-field-group">
            <label>Indoor Banquet Ventilation Tier</label>
            <div className="lawn-split-buttons-row">
              <button type="button" className={`lawn-toggle-action-btn tactile-node ${isAC ? 'active-lawn-toggle' : 'deemed-toggle'}`} onClick={() => setIsAC(true)}>Centralized AC Hall</button>
              <button type="button" className={`lawn-toggle-action-btn tactile-node ${!isAC ? 'active-lawn-toggle' : 'deemed-toggle'}`} onClick={() => setIsAC(false)}>Standard Non-AC Hall</button>
            </div>
          </div>

          <div className="lawn-field-group">
            <label>Allotted Luxury Guest Suites: <strong>{rooms} Rooms</strong></label>
            <input type="range" min="0" max="20" step="1" value={rooms} onChange={(e) => setRooms(parseInt(e.target.value))} className="lawn-range-slider" />
          </div>

          <div className="lawn-invoice-box">
            <div className="lawn-invoice-row"><span>Base Venue Space Rental:</span> <span>₹{basePrice.toLocaleString()}</span></div>
            <div className="lawn-invoice-row"><span>Banquet HVAC Surcharge:</span> <span>₹{acSurcharge.toLocaleString()}</span></div>
            <div className="lawn-invoice-row"><span>Attendance Surcharge (₹50/guest):</span> <span>₹{guestCost.toLocaleString()}</span></div>
            <div className="lawn-invoice-row"><span>Suite Allocation (₹2,500/room):</span> <span>₹{roomCost.toLocaleString()}</span></div>
            <div className="lawn-invoice-row lawn-gross-total"><span>Estimated Cost Metric:</span> <span>₹{estimatedTotal.toLocaleString()}</span></div>
          </div>

          <button className="lawn-submit-btn-gold tactile-node" onClick={handleLockContract}>
            {isBooked ? "✓ Venue Hold Secured" : "Lock Event Booking Contract"}
          </button>
        </div>

      </div>

      {selectedGalleryImg && (
        <div className="lawn-spotlight-overlay" onClick={() => setSelectedGalleryImg(null)}>
          <div className="lawn-spotlight-modal elite-shadow-gold" onClick={(e) => e.stopPropagation()}>
            <button className="lawn-modal-close-btn" onClick={() => setSelectedGalleryImg(null)}>×</button>
            <div className="lawn-modal-split-box">
              <div className="lawn-modal-media-pane">
                <img src={selectedGalleryImg.img} alt={selectedGalleryImg.title} className="lawn-modal-large-img" />
              </div>
              <div className="lawn-modal-data-pane">
                <span className="lawn-pill-badge">Live Structural View</span>
                <h2>{selectedGalleryImg.title}</h2>
                <div className="lawn-gold-line"></div>
                <p className="lawn-modal-long-desc">This architecture is calibrated to fit high-profile layouts seamlessly. Mapped onto continuous data channels.</p>
                <button className="lawn-submit-btn-gold tactile-node" onClick={() => setSelectedGalleryImg(null)}>Apply Structural Tier to Setup</button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}