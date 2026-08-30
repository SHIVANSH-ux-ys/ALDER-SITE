import React, { useState } from 'react';

export default function StoreLocator({ stores = [] }) {
  const [selectedStore, setSelectedStore] = useState(stores[0] || null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredStores = stores.filter(store => 
    store.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    store.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section className="decorsec" id="stores" style={{ padding: '96px 56px', background: 'var(--bg-mid)' }}>
      <div className="decorsec__hdr">
        <span className="eyebrow" style={{ display: 'block', textAlign: 'center', color: 'var(--gold)' }}>ALDER Experience Centers</span>
        <h2 className="sec-title" style={{ textAlign: 'center', color: 'var(--cream)' }}>Visit Our <em>Showrooms</em></h2>
        <p className="decorsec__sub" style={{ textAlign: 'center' }}>Touch the fabrics, test the comfort, and consult our design experts in person.</p>
      </div>

      <div className="loc-panel">
        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
          <input 
            type="text" 
            className="p-avail__input" 
            placeholder="Search by city (e.g. Mumbai, Bangalore, Delhi)..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ padding: '12px 18px', fontSize: '.85rem' }}
          />
        </div>

        <div className="loc-grid">
          {/* Store List */}
          <div className="loc-list">
            {filteredStores.length === 0 ? (
              <p style={{ color: 'var(--grey)', fontSize: '.85rem', padding: '20px', textAlign: 'center' }}>
                No showrooms found matching your search.
              </p>
            ) : (
              filteredStores.map(store => (
                <div 
                  key={store.id} 
                  className={`loc-card ${selectedStore?.id === store.id ? 'selected' : ''}`}
                  onClick={() => setSelectedStore(store)}
                >
                  <div className="loc-card__name">{store.name}</div>
                  <div className="loc-card__dist">Showroom Location</div>
                  <div className="loc-card__addr">{store.address}</div>
                  <div style={{ display: 'flex', gap: '12px', marginTop: '10px', fontSize: '.72rem', color: 'var(--grey)' }}>
                    <span>🕒 {store.hours}</span>
                    <span>📞 {store.phone}</span>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Interactive Map Visualisation */}
          <div className="loc-map">
            {/* Styled Background Grid for Tech/Luxury Architectural Vibe */}
            <div style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: 'radial-gradient(var(--border) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
              opacity: 0.25
            }}></div>

            {selectedStore && (
              <div 
                className="loc-map__marker"
                style={{ 
                  top: `${selectedStore.coordinates.y}%`, 
                  left: `${selectedStore.coordinates.x}%`,
                  transform: 'translate(-50%, -100%)'
                }}
              >
                <span className="loc-map__pin">📍</span>
                <div className="loc-map__lbl">
                  <strong>{selectedStore.name}</strong>
                  <br />
                  <span style={{ fontSize: '.5rem', opacity: 0.7 }}>Coordinates: {selectedStore.coordinates.x}°N, {selectedStore.coordinates.y}°E</span>
                </div>
              </div>
            )}

            {/* Static decorative background nodes representing city connections */}
            <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', opacity: 0.1 }}>
              <path d="M 20,40 Q 50,20 80,40 T 120,80" stroke="var(--gold)" fill="none" strokeWidth="1" strokeDasharray="4" />
              <path d="M 50,80 Q 90,60 120,40" stroke="var(--gold)" fill="none" strokeWidth="1" strokeDasharray="4" />
            </svg>
            
            <div style={{ position: 'absolute', bottom: '15px', left: '20px', fontSize: '.64rem', color: 'var(--grey)', letterSpacing: '1px', textTransform: 'uppercase' }}>
              ✦ Interactive Showroom Map Grid
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
