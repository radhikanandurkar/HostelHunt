import React, { useState } from 'react';
import { hostels } from './data';
import './App.css'; // Your CSS files remain 100% untouched

export default function App() {
  const [search, setSearch] = useState('');
  const [maxPrice, setMaxPrice] = useState(15000);
  const [hostelType, setHostelType] = useState('All'); // State for Type dropdown
  const [showSuggestions, setShowSuggestions] = useState(false);

  // --- States for Contact & Admission Workflow ---
  const [selectedHostel, setSelectedHostel] = useState(null);
  const [studentData, setStudentData] = useState({ name: '', email: '', phone: '' });
  const [isConfirmed, setIsConfirmed] = useState(false);

  // 1. Generate unique search autocomplete suggestions for Names and Areas
  const suggestions = [];
  hostels.forEach(h => {
    if (h.name && !suggestions.includes(h.name)) suggestions.push(h.name);
    if (h.location && !suggestions.includes(h.location)) suggestions.push(h.location);
  });

  const filteredSuggestions = search 
    ? suggestions.filter(item => item.toLowerCase().includes(search.toLowerCase()))
    : [];

  // 2. Strict filtering logic that avoids duplicate renders
  const uniqueHostelsMap = new Map();
  hostels.forEach(h => {
    const matchesSearch = h.name.toLowerCase().includes(search.toLowerCase()) || 
                          h.location.toLowerCase().includes(search.toLowerCase());
    const matchesPrice = Number(h.price) <= Number(maxPrice);
    const matchesType = hostelType === 'All' || h.type.toLowerCase() === hostelType.toLowerCase();

    if (matchesSearch && matchesPrice && matchesType) {
      uniqueHostelsMap.set(h.id, h); // Map enforces unique id entries
    }
  });
  const filtered = Array.from(uniqueHostelsMap.values());

  const handleAdmissionSubmit = (e) => {
    e.preventDefault();
    if (!studentData.name || !studentData.email || !studentData.phone) {
      alert("Please fill in all details to proceed.");
      return;
    }
    setIsConfirmed(true);
  };

  const closeModal = () => {
    setSelectedHostel(null);
    setStudentData({ name: '', email: '', phone: '' });
    setIsConfirmed(false);
  };

  return (
    <div>
      <nav className="navbar" style={{
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '15px 5%',
  background: 'linear-gradient(135deg, #1e3a8a 0%, #0f172a 100%)', // Premium Deep Blue Gradient
  boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
  borderBottom: 'none'
}}>
  {/* Modernized HostelHunt Logo Setup */}
  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
    <span style={{
      fontSize: '24px',
      background: 'var(--primary, #ea580c)',
      padding: '6px 12px',
      borderRadius: '8px',
      color: 'white',
      fontWeight: 'bold',
      boxShadow: '0 2px 8px rgba(234,88,12,0.3)'
    }}>
      🏠
    </span>
    <h1 style={{
      fontSize: '24px', 
      margin: 0, 
      fontWeight: '700', 
      color: '#ffffff',
      letterSpacing: '-0.5px',
      fontFamily: 'sans-serif'
    }}>
      Hostel<span style={{ color: 'var(--primary, #ea580c)' }}>Hunt</span>
    </h1>
  </div>

  <h1 style={{ margin: 0, cursor: 'pointer', fontSize: '24px' }}>☀️</h1>
</nav>

      <header className="hero">
        <span className="badge">Find your next home</span>
        <h2 style={{fontSize: '48px', margin: '20px 0'}}>Discover the perfect <i style={{color: 'var(--primary)'}}>hostel</i></h2>
        
        <div className="search-container">
          {/* Search Field with Dropdown Suggestions container */}
          <div className="input-group" style={{gridColumn: 'span 2', position: 'relative'}}>
            <label>Search</label>
            <input 
              placeholder="Hostel name or area..." 
              value={search}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 200)} // Delay allows click handling
              onChange={(e) => {
                setSearch(e.target.value);
                setShowSuggestions(true);
              }} 
            />

            {/* Suggestions Box Panel */}
            {showSuggestions && filteredSuggestions.length > 0 && (
              <div style={{
                position: 'absolute',
                top: '100%',
                left: 0,
                right: 0,
                backgroundColor: 'white',
                border: '1px solid var(--border)',
                borderRadius: '8px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                zIndex: 100,
                maxHeight: '180px',
                overflowY: 'auto',
                marginTop: '5px'
              }}>
                {filteredSuggestions.map((suggestion, idx) => (
                  <div 
                    key={idx}
                    onMouseDown={() => {
                      setSearch(suggestion);
                      setShowSuggestions(false);
                    }}
                    style={{
                      padding: '10px 15px',
                      cursor: 'pointer',
                      borderBottom: idx !== filteredSuggestions.length - 1 ? '1px solid #f3f4f6' : 'none',
                      fontSize: '14px',
                      color: '#374151',
                      textAlign: 'left'
                    }}
                    onMouseEnter={(e) => e.target.style.backgroundColor = '#f3f4f6'}
                    onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                  >
                    🔍 {suggestion}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* New 4-Option Hostel Type Selector */}
          <div className="input-group">
            <label>Type</label>
            <select 
              value={hostelType} 
              onChange={(e) => setHostelType(e.target.value)}
              style={{padding: '10px 0', border: 'none', borderBottom: '1px solid var(--border)', background: 'transparent', fontSize: '14px', outline: 'none'}}
            >
              <option value="All">All</option>
              <option value="Boys">Boys</option>
              <option value="Girls">Girls</option>
              <option value="Co-ed">Co-ed</option>
            </select>
          </div>

          <div className="input-group" >
            <label>Max Rent: ₹{maxPrice}</label>
            <input type="range" min="3000" max="15000" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} />
          </div>
        </div>
      </header>

      <div className="hostel-grid">
        {filtered.map(hostel => (
          <div key={hostel.id} className="card">
            <img src={hostel.image} className="card-img" alt={hostel.name} />
            <div className="card-content">
              <div style={{display:'flex', justifyContent:'space-between'}}>
                <div>
                  <h3 style={{margin:0}}>{hostel.name}</h3>
                  <p style={{color:'var(--gray)', fontSize:'14px', margin: '5px 0'}}>📍 {hostel.location}</p>
                  <span style={{fontSize: '12px', background: '#f3f4f6', padding: '2px 6px', borderRadius: '4px', color: 'var(--gray)'}}>{hostel.type}</span>
                </div>
                <div className="price">₹{hostel.price}</div>
              </div>

              <button 
                className="contact-btn" 
                onClick={() => setSelectedHostel(hostel)}
                style={{
                  width: '100%',
                  padding: '10px',
                  marginTop: '15px',
                  background: 'var(--primary)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  fontWeight: 'bold',
                  cursor: 'pointer'
                }}
              >
                Contact & Book
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* --- POPUP WINDOW MODAL PANEL --- */}
      {selectedHostel && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
          backgroundColor: 'rgba(0, 0, 0, 0.5)', display: 'flex', justifyContent: 'center',
          alignItems: 'center', zIndex: 9999
        }}>
          <div style={{
            background: 'white', padding: '30px', borderRadius: '12px', width: '90%',
            maxWidth: '450px', boxShadow: '0 4px 20px rgba(0,0,0,0.2)', position: 'relative',
            color: '#111827', fontFamily: 'sans-serif'
          }}>
            <button 
              onClick={closeModal}
              style={{ position: 'absolute', top: '15px', right: '15px', background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer', color: '#6b7280' }}
            >
              &times;
            </button>
            
            {!isConfirmed ? (
              <>
                <h2 style={{ margin: '0 0 10px 0', fontSize: '20px' }}>Apply for {selectedHostel.name}</h2>
                <div style={{ background: '#f3f4f6', padding: '12px', borderRadius: '8px', marginBottom: '20px', fontSize: '14px' }}>
                  <p style={{ margin: '4px 0' }}><strong>📍 Location:</strong> {selectedHostel.location}</p>
                  <p style={{ margin: '4px 0' }}><strong>📞 Warden Contact:</strong> +91 98765 {80000 + selectedHostel.id}</p>
                  <p style={{ margin: '4px 0' }}><strong>✉️ Email:</strong> info@{selectedHostel.name.toLowerCase().replace(/\s+/g, '')}.com</p>
                  <p style={{ margin: '4px 0' }}><strong>💰 Monthly Rent:</strong> ₹{selectedHostel.price}</p>
                </div>
                
                <form onSubmit={handleAdmissionSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <h3 style={{ margin: '0', fontSize: '15px' }}>Enter Student Details</h3>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <label style={{ fontSize: '12px', fontWeight: 'bold', color: '#4b5563' }}>Full Name</label>
                    <input 
                      type="text" required placeholder="Your Name" value={studentData.name}
                      style={{ padding: '8px', border: '1px solid #d1d5db', borderRadius: '6px' }}
                      onChange={(e) => setStudentData({...studentData, name: e.target.value})}
                    />
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <label style={{ fontSize: '12px', fontWeight: 'bold', color: '#4b5563' }}>Email Address</label>
                    <input 
                      type="email" required placeholder="name@student.com" value={studentData.email}
                      style={{ padding: '8px', border: '1px solid #d1d5db', borderRadius: '6px' }}
                      onChange={(e) => setStudentData({...studentData, email: e.target.value})}
                    />
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <label style={{ fontSize: '12px', fontWeight: 'bold', color: '#4b5563' }}>Phone Number</label>
                    <input 
                      type="tel" required placeholder="10-digit mobile number" value={studentData.phone}
                      style={{ padding: '8px', border: '1px solid #d1d5db', borderRadius: '6px' }}
                      onChange={(e) => setStudentData({...studentData, phone: e.target.value})}
                    />
                  </div>

                  <button 
                    type="submit" 
                    style={{ background: 'var(--primary)', color: 'white', border: 'none', padding: '12px', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', marginTop: '10px' }}
                  >
                    Confirm Admission
                  </button>
                </form>
              </>
            ) : (
              <div style={{ textAlign: 'center', padding: '10px 0' }}>
                <span style={{ fontSize: '40px' }}>✅</span>
                <h2 style={{ margin: '10px 0', color: '#16a34a' }}>Admission Confirmed!</h2>
                <p style={{ fontSize: '14px', lineHeight: '1.5' }}>
                  Congratulations <strong>{studentData.name}</strong>! Your admission request at <strong>{selectedHostel.name}</strong> has been secured successfully.
                </p>
                <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', padding: '12px', borderRadius: '8px', margin: '15px 0', textAlign: 'left', fontSize: '13px' }}>
                  <p style={{ margin: '4px 0' }}><strong>Student Phone:</strong> {studentData.phone}</p>
                  <p style={{ margin: '4px 0' }}><strong>Rent Plan:</strong> ₹{selectedHostel.price}/month</p>
                  <p style={{ margin: '4px 0' }}><strong>Booking Code:</strong> HT-{Math.floor(100000 + Math.random() * 900000)}</p>
                </div>
                <button onClick={closeModal} style={{ background: '#374151', color: 'white', border: 'none', padding: '8px 20px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}