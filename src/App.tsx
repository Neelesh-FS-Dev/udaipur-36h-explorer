import { useState } from 'react';
import {
  Calendar,
  Clock,
  MapPin,
  Compass,
  Coffee,
  DollarSign,
  CloudRain,
  Shield,
  Info,
  Camera,
  Navigation,
  Users,
  Award,
  AlertTriangle,
  Luggage,
  Car,
  HelpCircle,
  CheckCircle2
} from 'lucide-react';
import {
  ATTRACTIONS,
  RESTAURANTS,
  TIMETABLE_DAY1,
  TIMETABLE_DAY2,
  SKIPPED_OVERRATED,
  HIDDEN_GEMS,
  VIRAL_FOOD_TRENDS
} from './data';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState<'timeline' | 'attractions' | 'food' | 'logistics' | 'budget'>('timeline');
  const [timelineDay, setTimelineDay] = useState<'day1' | 'day2'>('day1');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [budgetStyle, setBudgetStyle] = useState<'budget' | 'midrange' | 'luxury'>('midrange');

  const [completed, setCompleted] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('udaipur_36h_completed');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const toggleCompleted = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = { ...completed, [id]: !completed[id] };
    setCompleted(updated);
    localStorage.setItem('udaipur_36h_completed', JSON.stringify(updated));
  };

  const activeTimetable = timelineDay === 'day1' ? TIMETABLE_DAY1 : TIMETABLE_DAY2;

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const budgetBreakdown = {
    budget: {
      transport: 1000,
      entryFees: 2400,
      food: 2000,
      shopping: 800,
      misc: 300,
      desc: "Perfect for budget travelers using auto-rickshaws, enjoying local street foods and pure veg local restaurants, while covering all main sights.",
      total: 6500
    },
    midrange: {
      transport: 2500,
      entryFees: 3200,
      food: 4200,
      shopping: 3000,
      misc: 800,
      desc: "Recommended. Balanced itinerary with private AC cabs for out-of-town spots, dining at premium lake view rooftops like Ambrai & Jheel's, local guides, and authentic shopping.",
      total: 13700
    },
    luxury: {
      transport: 5000,
      entryFees: 7500,
      food: 12000,
      shopping: 15000,
      misc: 2500,
      desc: "Elite experience with private luxury SUV chauffeurs, private guides, premium private sunset boat cruises, dining at fine heritage palaces, and buying high-end authentic Mewar art and jewelry.",
      total: 42000
    }
  };

  const currentBudget = budgetBreakdown[budgetStyle];

  return (
    <div className="app-container">
      {/* Royal Hero Section */}
      <header className="hero-header">
        <div className="hero-content">
          <div className="hero-badge">Expert Mewari Travel Guide</div>
          <h1 className="hero-title">Udaipur 36-Hour Explorer</h1>
          <p className="hero-subtitle">
            Experience the royal grandeur, shimmering lakes, and hidden wonders of the "City of Lakes" in a highly optimized 36-hour monsoon adventure (16-17 August).
          </p>
          <div className="hero-meta">
            <div className="hero-meta-item">
              <Calendar className="hero-meta-icon" />
              <span>16 Aug, 9:00 AM – 17 Aug, 2:00 PM</span>
            </div>
            <div className="hero-meta-item">
              <Compass className="hero-meta-icon" />
              <span>Optimized Route (No Backtracking)</span>
            </div>
            <div className="hero-meta-item">
              <CloudRain className="hero-meta-icon" />
              <span>Monsoon Responsive Plan</span>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="dashboard-tabs">
        <button
          className={`tab-btn ${activeTab === 'timeline' ? 'active' : ''}`}
          onClick={() => setActiveTab('timeline')}
        >
          <Clock size={18} />
          <span>36h Timetable</span>
        </button>
        <button
          className={`tab-btn ${activeTab === 'attractions' ? 'active' : ''}`}
          onClick={() => setActiveTab('attractions')}
        >
          <Compass size={18} />
          <span>Sights & Senses</span>
        </button>
        <button
          className={`tab-btn ${activeTab === 'food' ? 'active' : ''}`}
          onClick={() => setActiveTab('food')}
        >
          <Coffee size={18} />
          <span>Foodie Guide</span>
        </button>
        <button
          className={`tab-btn ${activeTab === 'budget' ? 'active' : ''}`}
          onClick={() => setActiveTab('budget')}
        >
          <DollarSign size={18} />
          <span>Cost Estimator</span>
        </button>
        <button
          className={`tab-btn ${activeTab === 'logistics' ? 'active' : ''}`}
          onClick={() => setActiveTab('logistics')}
        >
          <Info size={18} />
          <span>Logistics & Tips</span>
        </button>
      </nav>

      {/* Main Workspace Content */}
      <main className="dashboard-content">
        
        {/* Monsoon Alert Banner */}
        <div className="monsoon-banner">
          <CloudRain className="monsoon-banner-icon" />
          <div>
            <div className="monsoon-banner-title">August Monsoon Weather Warning & Lake Dynamics</div>
            <p className="monsoon-banner-desc">
              Udaipur during mid-August is breathtakingly green as the lakes fill to the brim. Average temperatures range from 24°C to 30°C. 
              <strong> Rain Backup:</strong> Heavy showers can briefly halt boat rides and make the Bahubali sunrise trail slippery. If disrupted, 
              pivot to the indoor halls of City Palace or relax with hot ginger tea at lakeside cafés. Always carry a poncho and umbrella!
            </p>
          </div>
        </div>

        {/* TIMELINE TAB */}
        {activeTab === 'timeline' && (
          <div>
            {/* Day Toggle */}
            <div className="day-toggle-container">
              <button
                className={`day-btn ${timelineDay === 'day1' ? 'active' : ''}`}
                onClick={() => setTimelineDay('day1')}
              >
                <span>Day 1 — August 16</span>
                <span className="day-btn-subtitle">Arrival & Royal Heritage Sights</span>
              </button>
              <button
                className={`day-btn ${timelineDay === 'day2' ? 'active' : ''}`}
                onClick={() => setTimelineDay('day2')}
              >
                <span>Day 2 — August 17</span>
                <span className="day-btn-subtitle">Sunrise Views & Local Markets</span>
              </button>
            </div>

            {/* Timetable List */}
            <div className="timeline-list">
              {activeTimetable.map((item, index) => {
                const attraction = ATTRACTIONS.find(a => a.id === item.attractionId);
                const isExpanded = expandedId === item.activity;

                return (
                  <div 
                    key={index} 
                    className={`timeline-item ${item.isRestaurant ? 'restaurant' : ''}`}
                  >
                    <div className="timeline-marker"></div>
                    <div 
                      className={`timeline-card ${completed[timelineDay + '-' + item.time] ? 'completed' : ''}`}
                      onClick={() => item.attractionId && toggleExpand(item.activity)}
                    >
                      <div className="timeline-card-header" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%'}}>
                        <div style={{display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap'}}>
                          <span className="timeline-time-badge">{item.time}</span>
                          <span className="timeline-duration-badge">
                            <Clock size={14} /> {item.duration}
                          </span>
                        </div>
                        
                        {/* Neubrutalist Completion Toggle Checkbox */}
                        <button
                          onClick={(e) => toggleCompleted(timelineDay + '-' + item.time, e)}
                          style={{
                            background: completed[timelineDay + '-' + item.time] ? 'var(--accent-neon)' : 'var(--card-bg)',
                            color: '#000',
                            border: '3px solid var(--border)',
                            borderRadius: '8px',
                            width: '32px',
                            height: '32px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            boxShadow: completed[timelineDay + '-' + item.time] ? 'none' : '3px 3px 0px var(--border)',
                            transform: completed[timelineDay + '-' + item.time] ? 'translate(2px, 2px)' : 'none',
                            fontWeight: 'bold',
                            fontSize: '1rem',
                            flexShrink: 0
                          }}
                          title="Mark activity as done"
                        >
                          {completed[timelineDay + '-' + item.time] ? '✓' : ''}
                        </button>
                      </div>
                      
                      <h3 className="timeline-title">{item.activity}</h3>

                      {item.carRestricted && (
                        <div style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          background: '#ff5e89',
                          color: '#000',
                          fontWeight: 800,
                          fontSize: '0.8rem',
                          padding: '6px 12px',
                          border: '2px solid var(--border)',
                          borderRadius: '8px',
                          marginBottom: '12px',
                          textTransform: 'uppercase',
                          letterSpacing: '0.5px'
                        }}>
                          <AlertTriangle size={14} />
                          🚫 NO CAR ZONE (Walk/Hire Auto)
                        </div>
                      )}
                      
                      <div className="timeline-meta-row">
                        <div className="timeline-meta-item">
                          <MapPin className="timeline-meta-icon" />
                          <span>{item.address.split(',')[0]}</span>
                        </div>
                        <div className="timeline-meta-item">
                          <Car className="timeline-meta-icon" />
                          <span>Transit: {item.travelTime}</span>
                        </div>
                        {item.attractionId && (
                          <div className="timeline-meta-item" style={{color: 'var(--accent)'}}>
                            <Info size={14} />
                            <span>{isExpanded ? 'Click to collapse details' : 'Click to expand local details'}</span>
                          </div>
                        )}
                      </div>

                      {item.parkingInfo && (
                        <div style={{fontSize: '0.85rem', background: 'var(--pill-bg)', border: '2px solid var(--border)', borderRadius: '12px', padding: '12px', marginTop: '8px', display: 'flex', flexDirection: 'column', gap: '6px'}} onClick={(e) => e.stopPropagation()}>
                          <div style={{display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, color: 'var(--text-h)'}}>
                            <Car size={16} style={{color: 'var(--accent-secondary)'}} />
                            <span>🚗 CAR PARKING LOT:</span>
                          </div>
                          <p style={{margin: 0, opacity: 0.9, lineHeight: 1.4}}>{item.parkingInfo}</p>
                          <div style={{display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, color: 'var(--text-h)', marginTop: '4px'}}>
                            <Compass size={16} style={{color: 'var(--accent-neon)'}} />
                            <span>🚶 WALKING INSTRUCTIONS:</span>
                          </div>
                          <p style={{margin: 0, opacity: 0.9, lineHeight: 1.4}}>{item.walkInfo}</p>
                        </div>
                      )}

                      {item.trafficAlert && (
                        <div style={{fontSize: '0.85rem', borderLeft: '4px solid var(--accent-secondary)', paddingLeft: '10px', marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '4px'}} onClick={(e) => e.stopPropagation()}>
                          <div style={{fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-h)'}}>
                            <AlertTriangle size={14} style={{color: 'var(--accent-secondary)'}} />
                            <span>🚗 Peak Traffic & Travel Alert:</span>
                          </div>
                          <p style={{margin: 0, opacity: 0.85, fontStyle: 'italic', lineHeight: 1.4}}>{item.trafficAlert}</p>
                        </div>
                      )}

                      {/* Expandable guide info */}
                      {isExpanded && attraction && (
                        <div className="timeline-expanded" onClick={(e) => e.stopPropagation()}>
                          <div className="expand-grid">
                            <div className="expand-detail-group">
                              <div className="expand-detail-label">
                                <Award className="expand-detail-icon" /> Why It's Worth It
                              </div>
                              <p>{attraction.whyVisit}</p>
                            </div>
                            
                            <div className="expand-detail-group">
                              <div className="expand-detail-label">
                                <Camera className="expand-detail-icon" /> Best Photography Spots
                              </div>
                              <p>{attraction.photoSpots}</p>
                            </div>

                            <div className="expand-detail-group">
                              <div className="expand-detail-label">
                                <DollarSign className="expand-detail-icon" /> Entry & Timing
                              </div>
                              <p><strong>Fee:</strong> {attraction.entryFee}</p>
                              <p><strong>Hours:</strong> {attraction.openingHours}</p>
                            </div>

                            <div className="expand-detail-group">
                              <div className="expand-detail-label">
                                <Users className="expand-detail-icon" /> Crowds & Best Time
                              </div>
                              <p><strong>Crowd:</strong> {attraction.crowdLevel}</p>
                              <p><strong>Best Time:</strong> {attraction.bestTime}</p>
                            </div>
                          </div>

                          <div className="expand-detail-group" style={{marginBottom: '16px'}}>
                            <div className="expand-detail-label">
                              <HelpCircle className="expand-detail-icon" /> Local Secrets & Tips
                            </div>
                            <p>{attraction.tips}</p>
                          </div>

                          <div className="expand-grid" style={{fontSize: '0.85rem', opacity: 0.9}}>
                            <div>
                              <p><strong>📍 Coordinates:</strong> {attraction.latLong}</p>
                              <p><strong>🚗 Parking:</strong> {attraction.parking}</p>
                            </div>
                            <div>
                              <p><strong>🚻 Public Washrooms:</strong> {attraction.washrooms}</p>
                              <p><strong>🏠 Address:</strong> {attraction.address}</p>
                            </div>
                          </div>

                          <div className="expand-map-section">
                            <span>Get instant turn-by-turn navigation in Google Maps</span>
                            <a 
                              href={attraction.mapsLink} 
                              target="_blank" 
                              rel="noopener noreferrer" 
                              className="btn-primary"
                            >
                              <Navigation size={14} />
                              Open in Maps
                            </a>
                          </div>
                        </div>
                      )}

                      {!item.attractionId && (
                        <div className="expand-map-section" onClick={(e) => e.stopPropagation()}>
                          <span style={{fontSize: '0.9rem'}}>{item.address}</span>
                          <a 
                            href={item.mapsLink} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="btn-primary"
                          >
                            <Navigation size={14} />
                            Google Maps
                          </a>
                        </div>
                      )}

                    </div>
                  </div>
                );
              })}
            </div>

            {/* Day Route Buttons */}
            <div style={{marginTop: '40px', textAlign: 'center'}}>
              <h3 style={{marginBottom: '16px'}}>Complete Google Maps Navigation Routes</h3>
              <div style={{display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap'}}>
                <a 
                  href="https://www.google.com/maps/dir/Jagdish+Temple,+Udaipur/City+Palace,+Udaipur/Saheliyon-ki-Bari,+Udaipur/Sajjangarh+Monsoon+Palace,+Udaipur/Bagore+Ki+Haveli,+Udaipur/Ambrai+Restaurant,+Udaipur"
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn-primary"
                  style={{padding: '12px 24px'}}
                >
                  <Navigation size={18} />
                  Navigate Day 1 Route
                </a>
                <a 
                  href="https://www.google.com/maps/dir/Bahubali+Hills,+Udaipur/Lake+Pichola,+Udaipur/Hathi+Pol+Bazaar,+Udaipur/Krishna+Dal+Bati+Restro,+Udaipur"
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn-primary"
                  style={{padding: '12px 24px'}}
                >
                  <Navigation size={18} />
                  Navigate Day 2 Route
                </a>
              </div>
            </div>
          </div>
        )}

        {/* SIGHTS TAB */}
        {activeTab === 'attractions' && (
          <div>
            <h2 style={{textAlign: 'center', marginBottom: '30px'}}>Udaipur Sightseeing Catalog</h2>
            <div className="cards-grid">
              {ATTRACTIONS.map((attraction, idx) => (
                <div key={idx} className="detail-card">
                  <h3 style={{fontSize: '1.25rem', marginBottom: '8px', color: 'var(--text-h)'}}>{attraction.name}</h3>
                  <p style={{fontSize: '0.9rem', marginBottom: '14px', flexGrow: 1}}>{attraction.shortDesc}</p>
                  
                  <div style={{fontSize: '0.85rem', borderTop: '1px solid var(--border)', paddingTop: '12px', marginBottom: '12px'}}>
                    <p style={{marginBottom: '4px'}}><strong>⏱ Recommended Time:</strong> {attraction.recommendedTime}</p>
                    <p style={{marginBottom: '4px'}}><strong>🎟 Entry:</strong> {attraction.entryFee}</p>
                    <p style={{marginBottom: '4px'}}><strong>🕒 Hours:</strong> {attraction.openingHours}</p>
                    <p style={{marginBottom: '4px'}}><strong>📸 Photo Spot:</strong> {attraction.photoSpots}</p>
                  </div>
                  
                  <a 
                    href={attraction.mapsLink}
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="btn-primary"
                    style={{width: '100%', justifyContent: 'center', boxSizing: 'border-box'}}
                  >
                    <Navigation size={14} />
                    Directions in Maps
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* FOOD TAB */}
        {activeTab === 'food' && (
          <div>
            <h2 style={{textAlign: 'center', marginBottom: '10px'}}>Mewari Gastronomy & Classics</h2>
            <p style={{textAlign: 'center', maxWidth: '600px', margin: '0 auto 35px'}}>
              From the candlelit waters of Ambrai to the spicy street-side Kulhad coffee at Fateh Sagar and pure ghee Dal Baati feasts.
            </p>
            
            <div className="cards-grid" style={{marginBottom: '50px'}}>
              {RESTAURANTS.map((rest, idx) => (
                <div key={idx} className="detail-card">
                  <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start'}}>
                    <h3 style={{fontSize: '1.25rem', marginBottom: '4px'}}>{rest.name}</h3>
                    <span style={{fontFamily: 'var(--mono)', fontSize: '0.9rem', color: 'var(--accent)', fontWeight: 700}}>
                      ★ {rest.rating}
                    </span>
                  </div>
                  
                  <span className={`restaurant-tag ${
                    rest.isVeg === 'Veg' ? 'veg' : rest.isVeg === 'Non-Veg' ? 'nonveg' : 'both'
                  }`}>
                    {rest.isVeg}
                  </span>

                  <p style={{fontSize: '0.9rem', marginBottom: '12px', flexGrow: 1}}>{rest.whyRecommended}</p>
                  
                  <div style={{fontSize: '0.85rem', background: 'var(--pill-bg)', padding: '12px', border: '2px solid var(--border)', marginBottom: '16px'}}>
                    <p style={{marginBottom: '6px'}}><strong>🍛 Cuisine:</strong> {rest.cuisine}</p>
                    <p style={{marginBottom: '6px'}}><strong>✨ Must-Try:</strong></p>
                    <ul style={{margin: 0, paddingLeft: '18px'}}>
                      {rest.mustTry.map((dish, dIdx) => <li key={dIdx}>{dish}</li>)}
                    </ul>
                    <p style={{marginTop: '6px', marginBottom: 0}}>
                      <strong>💰 Cost for Two:</strong> ~₹{rest.costForTwo}
                    </p>
                  </div>

                  <a 
                    href={rest.mapsLink}
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="btn-primary"
                    style={{width: '100%', justifyContent: 'center', boxSizing: 'border-box'}}
                  >
                    <Navigation size={14} />
                    Directions / Location
                  </a>
                </div>
              ))}
            </div>

            <h2 style={{textAlign: 'center', marginBottom: '10px'}}>🔥 Viral Instagram Food Trends</h2>
            <p style={{textAlign: 'center', maxWidth: '600px', margin: '0 auto 35px'}}>
              Explore these viral, modern street food sensations currently taking Udaipur's food scene by storm!
            </p>

            <div className="cards-grid">
              {VIRAL_FOOD_TRENDS.map((trend, idx) => (
                <div key={idx} className="detail-card">
                  <div className="card-img-container">
                    <img src={trend.image} alt={trend.name} className="card-img" />
                  </div>
                  <h3 style={{fontSize: '1.25rem', marginBottom: '6px'}}>{trend.name}</h3>
                  <div className="gem-badge" style={{marginBottom: '10px'}}>{trend.source}</div>
                  <p style={{fontSize: '0.9rem', marginBottom: '12px', flexGrow: 1}}>{trend.desc}</p>
                  
                  <div style={{fontSize: '0.85rem', background: 'var(--pill-bg)', padding: '12px', border: '2px solid var(--border)', marginBottom: '16px'}}>
                    <p style={{marginBottom: '6px'}}><strong>📍 Location:</strong> {trend.location}</p>
                    <p style={{marginBottom: 0}}><strong>✨ Must-Try Item:</strong> {trend.mustTry}</p>
                  </div>

                  <a 
                    href={trend.mapsLink}
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="btn-primary"
                    style={{width: '100%', justifyContent: 'center', boxSizing: 'border-box'}}
                  >
                    <Navigation size={14} />
                    Find in Maps
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* BUDGET TAB */}
        {activeTab === 'budget' && (
          <div>
            <h2 style={{textAlign: 'center', marginBottom: '10px'}}>Interactive Budget Estimator</h2>
            <p style={{textAlign: 'center', maxWidth: '600px', margin: '0 auto 30px'}}>
              Select your travel persona below. Costs are calculated as estimated totals for <strong>TWO travelers</strong> for the entire 36-hour itinerary.
            </p>

            <div className="budget-dashboard">
              <div className="budget-selector-card">
                <h3 style={{fontSize: '1.2rem', marginBottom: '20px'}}>Select Travel Style</h3>
                
                <div 
                  className={`budget-option ${budgetStyle === 'budget' ? 'active' : ''}`}
                  onClick={() => setBudgetStyle('budget')}
                >
                  <div className="budget-option-title">
                    <span>Backpacker / Budget</span>
                    <span>~₹6,500</span>
                  </div>
                  <div className="budget-option-desc">Auto-rickshaws, street food, and standard entry options.</div>
                </div>

                <div 
                  className={`budget-option ${budgetStyle === 'midrange' ? 'active' : ''}`}
                  onClick={() => setBudgetStyle('midrange')}
                >
                  <div className="budget-option-title">
                    <span>Flashpacker / Mid-Range</span>
                    <span>~₹13,700</span>
                  </div>
                  <div className="budget-option-desc">Private taxi, lakeside rooftop dinners, and standard guides.</div>
                </div>

                <div 
                  className={`budget-option ${budgetStyle === 'luxury' ? 'active' : ''}`}
                  onClick={() => setBudgetStyle('luxury')}
                >
                  <div className="budget-option-title">
                    <span>Heritage / Luxury</span>
                    <span>~₹42,000</span>
                  </div>
                  <div className="budget-option-desc">SUV Chauffeur, palace dining, private cruises, and rich art purchases.</div>
                </div>
              </div>

              <div className="budget-details-card">
                <div className="budget-total-panel">
                  <div>
                    <h3 style={{fontSize: '1.4rem', marginBottom: '4px'}}>Estimated Total Cost</h3>
                    <p style={{fontSize: '0.85rem', opacity: 0.8}}>For 2 people over 36 hours (Excluding Hotel Booking)</p>
                  </div>
                  <div className="budget-total-val">₹{currentBudget.total.toLocaleString('en-IN')}</div>
                </div>

                <p style={{fontSize: '0.95rem', marginBottom: '24px', lineHeight: 1.5, fontStyle: 'italic'}}>
                  {currentBudget.desc}
                </p>

                <h4 style={{fontSize: '1.05rem', marginBottom: '16px', borderBottom: '1px solid var(--border)', paddingBottom: '8px'}}>Cost Breakdown</h4>

                <div className="budget-breakdown-item">
                  <div className="budget-item-label-row">
                    <span>Local Transport & Cabs</span>
                    <span>₹{currentBudget.transport.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="budget-bar-bg">
                    <div 
                      className="budget-bar-fill" 
                      style={{width: `${(currentBudget.transport / currentBudget.total) * 100}%`}}
                    ></div>
                  </div>
                </div>

                <div className="budget-breakdown-item">
                  <div className="budget-item-label-row">
                    <span>Entry Tickets & Boat Cruises</span>
                    <span>₹{currentBudget.entryFees.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="budget-bar-bg">
                    <div 
                      className="budget-bar-fill" 
                      style={{width: `${(currentBudget.entryFees / currentBudget.total) * 100}%`}}
                    ></div>
                  </div>
                </div>

                <div className="budget-breakdown-item">
                  <div className="budget-item-label-row">
                    <span>Meals, Cafes & Fine Dining</span>
                    <span>₹{currentBudget.food.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="budget-bar-bg">
                    <div 
                      className="budget-bar-fill" 
                      style={{width: `${(currentBudget.food / currentBudget.total) * 100}%`}}
                    ></div>
                  </div>
                </div>

                <div className="budget-breakdown-item">
                  <div className="budget-item-label-row">
                    <span>Shopping, Art & Souvenirs</span>
                    <span>₹{currentBudget.shopping.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="budget-bar-bg">
                    <div 
                      className="budget-bar-fill" 
                      style={{width: `${(currentBudget.shopping / currentBudget.total) * 100}%`}}
                    ></div>
                  </div>
                </div>

                <div className="budget-breakdown-item">
                  <div className="budget-item-label-row">
                    <span>Tips, Rain Gear & Emergency Misc</span>
                    <span>₹{currentBudget.misc.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="budget-bar-bg">
                    <div 
                      className="budget-bar-fill" 
                      style={{width: `${(currentBudget.misc / currentBudget.total) * 100}%`}}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* LOGISTICS TAB */}
        {activeTab === 'logistics' && (
          <div className="logistics-grid">
            
            {/* Column 1 */}
            <div style={{display: 'flex', flexDirection: 'column', gap: '30px'}}>
              
              <div className="logistics-card">
                <h3 style={{fontSize: '1.2rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px'}}>
                  <AlertTriangle style={{color: 'red'}} size={20} />
                  Overrated Places to Skip (Save Time!)
                </h3>
                <div style={{display: 'flex', flexDirection: 'column', gap: '16px'}}>
                  {SKIPPED_OVERRATED.map((place, index) => (
                    <div key={index} style={{fontSize: '0.9rem', borderBottom: index < SKIPPED_OVERRATED.length-1 ? '1px solid var(--border)' : 'none', paddingBottom: '12px'}}>
                      <div className="skip-badge">Skip / Optional</div>
                      <h4 style={{fontFamily: 'var(--sans)', fontWeight: 700, margin: '4px 0', fontSize: '1rem'}}>{place.name}</h4>
                      <p style={{opacity: 0.85, marginBottom: '6px'}}>{place.reason}</p>
                      <p style={{fontSize: '0.85rem'}}><strong>💡 Better Alternative:</strong> {place.alternative}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="logistics-card">
                <h3 style={{fontSize: '1.2rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px'}}>
                  <Award size={20} style={{color: 'var(--accent)'}} />
                  Udaipur Hidden Gems (Highly Recommended)
                </h3>
                <div style={{display: 'flex', flexDirection: 'column', gap: '16px'}}>
                  {HIDDEN_GEMS.map((gem, index) => (
                    <div key={index} style={{fontSize: '0.9rem', borderBottom: index < HIDDEN_GEMS.length - 1 ? '1px solid var(--border)' : 'none', paddingBottom: '16px', marginBottom: '16px'}}>
                      {gem.image && (
                        <div className="card-img-container" style={{height: '180px', marginBottom: '12px'}}>
                          <img src={gem.image} alt={gem.name} className="card-img" />
                        </div>
                      )}
                      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                        <div className="gem-badge" style={{marginBottom: '6px'}}>Local Secret</div>
                        {gem.mapsLink && (
                          <a href={gem.mapsLink} target="_blank" rel="noopener noreferrer" style={{fontSize: '0.8rem', fontWeight: 700, color: 'var(--accent-secondary)', textDecoration: 'none'}}>
                            Maps ↗
                          </a>
                        )}
                      </div>
                      <h4 style={{fontFamily: 'var(--sans)', fontWeight: 700, margin: '4px 0 8px', fontSize: '1.1rem'}}>{gem.name}</h4>
                      <p style={{opacity: 0.85, marginBottom: '4px'}}>{gem.desc}</p>
                      <p style={{fontSize: '0.8rem', fontWeight: 700, color: 'var(--accent)'}}>📍 {gem.location}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Column 2 */}
            <div style={{display: 'flex', flexDirection: 'column', gap: '30px'}}>
              
              <div className="logistics-card">
                <h3 style={{fontSize: '1.2rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px'}}>
                  <Luggage size={20} style={{color: 'var(--accent)'}} />
                  Things to Carry & Weather Packing List
                </h3>
                <p style={{fontSize: '0.9rem', opacity: 0.9}}>
                  Udaipur in August is humid, warm, and rainy. Packing light, breathable materials and robust waterproof items is crucial.
                </p>
                <div className="packing-grid">
                  <div className="packing-item">
                    <CheckCircle2 className="packing-icon" />
                    <span>Windproof Umbrella / Poncho</span>
                  </div>
                  <div className="packing-item">
                    <CheckCircle2 className="packing-icon" />
                    <span>Waterproof Hiking Shoes</span>
                  </div>
                  <div className="packing-item">
                    <CheckCircle2 className="packing-icon" />
                    <span>Ziploc Bags for Electronics</span>
                  </div>
                  <div className="packing-item">
                    <CheckCircle2 className="packing-icon" />
                    <span>Breathable Cotton Clothes</span>
                  </div>
                  <div className="packing-item">
                    <CheckCircle2 className="packing-icon" />
                    <span>Mosquito Repellent Cream</span>
                  </div>
                  <div className="packing-item">
                    <CheckCircle2 className="packing-icon" />
                    <span>Slip-on Shoes (for Temples)</span>
                  </div>
                </div>
              </div>

              <div className="logistics-card">
                <h3 style={{fontSize: '1.2rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px'}}>
                  <Shield size={20} style={{color: 'var(--accent)'}} />
                  Local Tips, Safety & Regulations
                </h3>
                <div style={{fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '12px'}}>
                  <p>
                    <strong>📸 Drone Regulations:</strong> Drones are highly restricted inside Udaipur city limits, especially around Lake Pichola, heritage hotels (Taj, Oberoi), and the City Palace complex. Drone flying is <strong>permitted and spectacular</strong> at Bahubali Hills (Lake Badi) under standard DGCA regulations.
                  </p>
                  <p>
                    <strong>🚻 Restroom Access:</strong> Public toilets are rare and poorly maintained. Always use restroom facilities inside cafes/restaurants (Jheel's, Ambrai) or inside major paid ticketed zones (City Palace, Sajjangarh, Saheliyon-ki-Bari).
                  </p>
                  <p>
                    <strong>🚗 Local Driving Warning:</strong> Do NOT rent self-drive cars in Udaipur. The lanes of the Old City are extremely narrow, steep, and pedestrian-only in many spots. Auto-rickshaws and walking are the only viable ways to move inside the Old City core.
                  </p>
                  <p>
                    <strong>💧 Drinking Water:</strong> Only drink mineral bottled water. Udaipur tap water during monsoon can be risky for foreign and out-of-town travelers.
                  </p>
                </div>
              </div>

            </div>

          </div>
        )}

      </main>

      <footer className="footer">
        <p>🗺 Created by a Local Udaipur Expert • Total Journey Distance: ~70 km • Designed for 16-17 August Trip</p>
        <p style={{fontSize: '0.75rem', marginTop: '6px', opacity: 0.7}}>© 2026 Udaipur 36h Explorer. Royal Mewar Heritage Series.</p>
      </footer>
    </div>
  );
}

export default App;
