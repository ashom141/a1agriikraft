import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './admin.css';

export default function AdminDashboard({ onBack }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [lawnBookings, setLawnBookings] = useState([]);
  const [restaurantReservations, setRestaurantReservations] = useState([]);
  const [barOrders, setBarOrders] = useState([]);
  const [liquorInventory, setLiquorInventory] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // New bottle form states
  const [newBottle, setNewBottle] = useState({
    name: '',
    category: 'whisky',
    region: '',
    age: '',
    asset_class: 'Premium',
    price: 950,
    img: '',
    is_available: true
  });

  // Fetch all database records
  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [lawnRes, restRes, barRes, liquorRes] = await Promise.all([
        axios.get('http://127.0.0.1:8000/api/lawn-bookings/'),
        axios.get('http://127.0.0.1:8000/api/restaurant-reservations/'),
        axios.get('http://127.0.0.1:8000/api/bar-orders/'),
        axios.get('http://127.0.0.1:8000/api/liquor-vault/')
      ]);
      setLawnBookings(lawnRes.data);
      setRestaurantReservations(restRes.data);
      setBarOrders(barRes.data);
      setLiquorInventory(liquorRes.data);
    } catch (error) {
      console.error("Failed to load admin dashboard telemetry:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // DELETE handlers
  const handleDeleteLawn = async (id) => {
    if (!window.confirm("Are you sure you want to cancel this Lawn booking contract?")) return;
    try {
      await axios.delete(`http://127.0.0.1:8000/api/lawn-bookings/${id}/`);
      setLawnBookings(prev => prev.filter(item => item.id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to cancel booking.");
    }
  };

  const handleDeleteRest = async (id) => {
    if (!window.confirm("Are you sure you want to release this table reservation?")) return;
    try {
      await axios.delete(`http://127.0.0.1:8000/api/restaurant-reservations/${id}/`);
      setRestaurantReservations(prev => prev.filter(item => item.id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to cancel table reservation.");
    }
  };

  const handleDeleteBarOrder = async (id) => {
    if (!window.confirm("Delete this lounge order?")) return;
    try {
      await axios.delete(`http://127.0.0.1:8000/api/bar-orders/${id}/`);
      setBarOrders(prev => prev.filter(item => item.id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete bar order.");
    }
  };

  const handleDeleteLiquor = async (id) => {
    if (!window.confirm("Permanently remove this bottle from inventory?")) return;
    try {
      await axios.delete(`http://127.0.0.1:8000/api/liquor-vault/${id}/`);
      setLiquorInventory(prev => prev.filter(item => item.id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete bottle.");
    }
  };

  // Toggle availability handler
  const handleToggleAvailability = async (item) => {
    try {
      const updatedStatus = !item.is_available;
      await axios.patch(`http://127.0.0.1:8000/api/liquor-vault/${item.id}/`, {
        is_available: updatedStatus
      });
      setLiquorInventory(prev => prev.map(b => b.id === item.id ? { ...b, is_available: updatedStatus } : b));
    } catch (err) {
      console.error(err);
      alert("Failed to update status.");
    }
  };

  // Add bottle handler
  const handleAddBottle = async (e) => {
    e.preventDefault();
    if (!newBottle.name || !newBottle.region) {
      alert("Please fill name and origin region.");
      return;
    }
    try {
      const response = await axios.post('http://127.0.0.1:8000/api/liquor-vault/', newBottle);
      if (response.status === 201) {
        setLiquorInventory(prev => [response.data, ...prev]);
        setNewBottle({
          name: '',
          category: 'whisky',
          region: '',
          age: '',
          asset_class: 'Premium',
          price: 950,
          img: '',
          is_available: true
        });
        alert("New brand successfully registered to the liquor vault!");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to add new bottle. Verify inputs.");
    }
  };

  // Metrics calculations
  const totalLawnRevenue = lawnBookings.reduce((sum, item) => sum + parseFloat(item.estimated_total), 0);
  const totalRestaurantCovers = restaurantReservations.reduce((sum, item) => sum + parseInt(item.total_covers || 0), 0);
  const activeLoungeOrders = barOrders.length;
  const totalBottlesCount = liquorInventory.length;

  return (
    <div className="admin-container">
      <header className="admin-header">
        <button className="admin-exit-btn" onClick={onBack}>← Return to Customer Hub</button>
        <div className="admin-badge-row">
          <span className="admin-badge">Secure Systems Console</span>
          <span className="live-status-pill">● System Live</span>
        </div>
        <h2>GOLDEN GROUP BUSINESS CONSOLE</h2>
        <p className="admin-subtitle">Unified Transaction Operations Control Center — Warora</p>
      </header>

      {/* ADMIN NAVIGATION TABS */}
      <div className="admin-nav-tabs">
        {['overview', 'lawn', 'restaurant', 'bar', 'inventory'].map(tab => (
          <button 
            key={tab} 
            className={`admin-tab-btn ${activeTab === tab ? 'active-admin-tab' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab.toUpperCase()}
          </button>
        ))}
        <button className="admin-tab-btn reload-btn" onClick={fetchData}>🔄 Refresh Data</button>
      </div>

      {isLoading ? (
        <div className="admin-loader">
          <div className="loading-spinner"></div>
          <p>Retrieving database transaction ledgers...</p>
        </div>
      ) : (
        <div className="admin-tab-content">
          {/* TAB 1: OVERVIEW METRICS */}
          {activeTab === 'overview' && (
            <div className="tab-pane fade-in">
              <div className="metrics-grid">
                <div className="metric-card glass-glow-gold">
                  <span className="metric-icon">🏰</span>
                  <div className="metric-info">
                    <h4>Lawn Operations Valuation</h4>
                    <h2>₹{totalLawnRevenue.toLocaleString()}</h2>
                    <p>{lawnBookings.length} Active Event Bookings secured</p>
                  </div>
                </div>

                <div className="metric-card glass-glow-restaurant">
                  <span className="metric-icon">🍽️</span>
                  <div className="metric-info">
                    <h4>Dining Cover Allocations</h4>
                    <h2>{totalRestaurantCovers} Seats</h2>
                    <p>{restaurantReservations.length} Reserved Banquet Tables</p>
                  </div>
                </div>

                <div className="metric-card glass-glow-bar">
                  <span className="metric-icon">🍸</span>
                  <div className="metric-info">
                    <h4>Vault Lounge Requests</h4>
                    <h2>{activeLoungeOrders} Orders</h2>
                    <p>Pour bookings and packages active</p>
                  </div>
                </div>

                <div className="metric-card glass-glow-inventory">
                  <span className="metric-icon">🍾</span>
                  <div className="metric-info">
                    <h4>Private Cask Stockpile</h4>
                    <h2>{totalBottlesCount} Labels</h2>
                    <p>{liquorInventory.filter(b => b.is_available).length} Available for customer pour</p>
                  </div>
                </div>
              </div>

              <div className="recent-activity-section">
                <h3>🔔 Recent Transaction Events</h3>
                <div className="activity-lists-row">
                  <div className="activity-column glass-panel">
                    <h4>Latest Lawn Reserves</h4>
                    <ul>
                      {lawnBookings.slice(0, 3).map((item, idx) => (
                        <li key={idx}>
                          <strong>{item.guest_name}</strong> - {item.event_type.toUpperCase()} (₹{parseFloat(item.estimated_total).toLocaleString()})
                        </li>
                      ))}
                      {lawnBookings.length === 0 && <li>No bookings</li>}
                    </ul>
                  </div>

                  <div className="activity-column glass-panel">
                    <h4>Latest Dining Bookings</h4>
                    <ul>
                      {restaurantReservations.slice(0, 3).map((item, idx) => (
                        <li key={idx}>
                          <strong>{item.guest_name}</strong> - {item.total_covers} Covers on {item.target_date}
                        </li>
                      ))}
                      {restaurantReservations.length === 0 && <li>No reservations</li>}
                    </ul>
                  </div>

                  <div className="activity-column glass-panel">
                    <h4>Latest Private Bar Orders</h4>
                    <ul>
                      {barOrders.slice(0, 3).map((item, idx) => (
                        <li key={idx}>
                          <strong>{item.guest_name}</strong> - {item.item_name} ({item.order_type})
                        </li>
                      ))}
                      {barOrders.length === 0 && <li>No bar orders</li>}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: LAWN BOOKINGS */}
          {activeTab === 'lawn' && (
            <div className="tab-pane fade-in">
              <div className="table-header-row">
                <h3>🏰 Lawn Hall Rental Contracts</h3>
                <span className="count-label">{lawnBookings.length} Bookings</span>
              </div>
              <div className="table-responsive-wrapper glass-panel">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Guest Name</th>
                      <th>Phone</th>
                      <th>Event Date</th>
                      <th>Event Type</th>
                      <th>Central AC</th>
                      <th>Suites Allotted</th>
                      <th>Total Valuation</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {lawnBookings.map((item) => (
                      <tr key={item.id}>
                        <td><strong>{item.guest_name}</strong></td>
                        <td>{item.phone_number || 'N/A'}</td>
                        <td><span className="date-tag">{item.event_date || 'Not Scheduled'}</span></td>
                        <td><span className={`event-badge ${item.event_type}`}>{item.event_type}</span></td>
                        <td>{item.is_ac ? '✅ AC Activated' : '❌ Non-AC'}</td>
                        <td>{item.rooms_allotted} Suites</td>
                        <td><strong className="gold-price-txt">₹{parseFloat(item.estimated_total).toLocaleString()}</strong></td>
                        <td>
                          <button className="action-btn cancel-btn" onClick={() => handleDeleteLawn(item.id)}>Void Contract</button>
                        </td>
                      </tr>
                    ))}
                    {lawnBookings.length === 0 && (
                      <tr><td colSpan="8" className="no-data">No Lawn booking records found in the database.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: RESTAURANT RESERVATIONS */}
          {activeTab === 'restaurant' && (
            <div className="tab-pane fade-in">
              <div className="table-header-row">
                <h3>🍽️ Fine Dining Table Reservations</h3>
                <span className="count-label">{restaurantReservations.length} Reservations</span>
              </div>
              <div className="table-responsive-wrapper glass-panel">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Guest Name</th>
                      <th>Phone</th>
                      <th>Total Covers</th>
                      <th>Dining Date</th>
                      <th>Pre-Ordered Menu Items</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {restaurantReservations.map((item) => (
                      <tr key={item.id}>
                        <td><strong>{item.guest_name}</strong></td>
                        <td>{item.phone_number}</td>
                        <td><span className="covers-tag">{item.total_covers} Seats</span></td>
                        <td><span className="date-tag">{item.target_date}</span></td>
                        <td>
                          <div className="order-items-cell" title={item.ordered_items}>
                            {item.ordered_items ? item.ordered_items : <span className="no-items-placeholder">None (Order at Table)</span>}
                          </div>
                        </td>
                        <td>
                          <button className="action-btn cancel-btn" onClick={() => handleDeleteRest(item.id)}>Release Table</button>
                        </td>
                      </tr>
                    ))}
                    {restaurantReservations.length === 0 && (
                      <tr><td colSpan="6" className="no-data">No Restaurant reservations found in the database.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 4: BAR ORDERS */}
          {activeTab === 'bar' && (
            <div className="tab-pane fade-in">
              <div className="table-header-row">
                <h3>🍸 Private Vault Lounge Bookings</h3>
                <span className="count-label">{barOrders.length} Orders</span>
              </div>
              <div className="table-responsive-wrapper glass-panel">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Guest Name</th>
                      <th>Phone Number</th>
                      <th>Requested Item / Pack</th>
                      <th>Order Classification</th>
                      <th>Placed Time</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {barOrders.map((item) => (
                      <tr key={item.id}>
                        <td><strong>{item.guest_name}</strong></td>
                        <td>{item.phone_number}</td>
                        <td><span className="item-name-tag">{item.item_name}</span></td>
                        <td>
                          <span className={`order-type-badge ${item.order_type}`}>
                            {item.order_type === 'pour' ? '🥃 Single Pour' : '🎁 VIP Package'}
                          </span>
                        </td>
                        <td>{new Date(item.created_at).toLocaleString()}</td>
                        <td>
                          <button className="action-btn cancel-btn" onClick={() => handleDeleteBarOrder(item.id)}>Delete Ticket</button>
                        </td>
                      </tr>
                    ))}
                    {barOrders.length === 0 && (
                      <tr><td colSpan="6" className="no-data">No Bar lounge orders recorded.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 5: LIQUOR INVENTORY */}
          {activeTab === 'inventory' && (
            <div className="tab-pane fade-in grid-split-layout">
              {/* LIST TABLE COLUMN */}
              <div className="inventory-list-side">
                <div className="table-header-row">
                  <h3>🍾 Vault Inventory Database</h3>
                  <span className="count-label">{liquorInventory.length} Items</span>
                </div>
                <div className="table-responsive-wrapper glass-panel">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Bottle Detail</th>
                        <th>Category</th>
                        <th>Origin</th>
                        <th>Price/Pour</th>
                        <th>Availability</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {liquorInventory.map((item) => (
                        <tr key={item.id} className={!item.is_available ? 'row-disabled' : ''}>
                          <td>
                            <div className="bottle-cell">
                              <img src={item.img || "https://images.unsplash.com/photo-1527281400828-ac34e5899b5a?auto=format&fit=crop&w=100&q=80"} alt={item.name} className="admin-bottle-thumb" />
                              <div>
                                <strong>{item.name}</strong>
                                <span className="bottle-subtext">{item.age !== "N/A" ? `${item.age} Aged` : "Reserve Bottling"} | {item.asset_class}</span>
                              </div>
                            </div>
                          </td>
                          <td><span className="category-tag">{item.category.toUpperCase()}</span></td>
                          <td>{item.region}</td>
                          <td><strong className="gold-price-txt">₹{item.price}</strong></td>
                          <td>
                            <button 
                              className={`toggle-status-btn ${item.is_available ? 'active' : 'disabled'}`}
                              onClick={() => handleToggleAvailability(item)}
                            >
                              {item.is_available ? 'In Stock' : 'Out of Stock'}
                            </button>
                          </td>
                          <td>
                            <button className="action-btn delete-btn" onClick={() => handleDeleteLiquor(item.id)}>Remove</button>
                          </td>
                        </tr>
                      ))}
                      {liquorInventory.length === 0 && (
                        <tr><td colSpan="6" className="no-data">No Liquor bottles found. Seed database first!</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* REGISTER NEW BOTTLE FORM COLUMN */}
              <div className="inventory-form-side glass-panel">
                <h3>➕ Register New Premium Brand</h3>
                <div className="gold-separator"></div>
                <form onSubmit={handleAddBottle} className="add-bottle-form">
                  <div className="form-group">
                    <label>Bottle Name / Label</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Glenfiddich Special Cask" 
                      value={newBottle.name}
                      onChange={e => setNewBottle({ ...newBottle, name: e.target.value })}
                      required 
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Category</label>
                      <select 
                        value={newBottle.category} 
                        onChange={e => setNewBottle({ ...newBottle, category: e.target.value })}
                      >
                        <option value="whisky">Whisky</option>
                        <option value="vodka">Vodka</option>
                        <option value="tequila">Tequila</option>
                        <option value="gin">Gin</option>
                        <option value="wine">Wine</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label>Asset Class Tier</label>
                      <select 
                        value={newBottle.asset_class} 
                        onChange={e => setNewBottle({ ...newBottle, asset_class: e.target.value })}
                      >
                        <option value="Premium">Premium</option>
                        <option value="Rare">Rare</option>
                        <option value="Prestige">Prestige</option>
                        <option value="Ultra Luxury">Ultra Luxury</option>
                        <option value="Bespoke">Bespoke</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Origin Country / Region</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Scotland" 
                        value={newBottle.region}
                        onChange={e => setNewBottle({ ...newBottle, region: e.target.value })}
                        required 
                      />
                    </div>

                    <div className="form-group">
                      <label>Age Statement</label>
                      <input 
                        type="text" 
                        placeholder="e.g. 18 Years or N/A" 
                        value={newBottle.age}
                        onChange={e => setNewBottle({ ...newBottle, age: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Price per Pour (₹)</label>
                      <input 
                        type="number" 
                        value={newBottle.price}
                        onChange={e => setNewBottle({ ...newBottle, price: parseInt(e.target.value) || 0 })}
                        min="50" 
                        required 
                      />
                    </div>

                    <div className="form-group">
                      <label>Image URL (Optional)</label>
                      <input 
                        type="url" 
                        placeholder="Paste image link" 
                        value={newBottle.img}
                        onChange={e => setNewBottle({ ...newBottle, img: e.target.value })}
                      />
                    </div>
                  </div>

                  <button type="submit" className="admin-submit-btn">
                    Register Cask to Vault
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
