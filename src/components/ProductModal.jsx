import React, { useState } from 'react';

export default function ProductModal({ product, onClose, onAddCart, stores = [] }) {
  const [pincode, setPincode] = useState('');
  const [deliveryResult, setDeliveryResult] = useState(null);
  const [activeTab, setActiveTab] = useState('specs'); // 'specs' | 'delivery' | 'stores'

  if (!product) return null;

  // Static detailed descriptions and specs if not provided
  const specs = product.specs || {
    material: product.category === 'sofa' ? 'Premium Velvet, Solid Pine wood structure' : 
              product.category === 'bed' ? 'Bouclé Upholstery, Oakwood slatted base' : 
              product.category === 'table' ? 'Solid Walnut wood, Travertine stone inlay' : 'Molded fiberglass, Premium steel swivel base',
    dimensions: product.category === 'sofa' ? 'W: 220cm × D: 95cm × H: 85cm' : 
                product.category === 'bed' ? 'W: 195cm × D: 215cm × H: 110cm' : 
                product.category === 'table' ? 'W: 180cm × D: 90cm × H: 75cm' : 'W: 85cm × D: 85cm × H: 90cm',
    weight: product.category === 'sofa' ? '65 kg' : 
            product.category === 'bed' ? '78 kg' : 
            product.category === 'table' ? '52 kg' : '24 kg',
    warranty: '5 Years Manufacturer Warranty'
  };

  const handleCheckDelivery = (e) => {
    e.preventDefault();
    if (!pincode || pincode.length !== 6 || isNaN(pincode)) {
      setDeliveryResult({ error: 'Please enter a valid 6-digit Pincode.' });
      return;
    }

    const firstTwo = pincode.substring(0, 2);
    let days = 5;
    let location = 'Standard Shipping Zone';
    let cost = Number(product.price) > 49999 ? 'FREE Delivery' : '₹1,499';

    // Pincode validation rules
    if (firstTwo === '40' || firstTwo === '41' || firstTwo === '42' || firstTwo === '43') {
      days = 1;
      location = 'Mumbai Metropolitan Area';
    } else if (firstTwo === '56' || firstTwo === '57' || firstTwo === '58') {
      days = 2;
      location = 'Bangalore Region';
    } else if (firstTwo === '11' || firstTwo === '12' || firstTwo === '13' || firstTwo === '20') {
      days = 2;
      location = 'Delhi NCR';
    } else {
      days = 4;
      location = 'Domestic Out-of-Metro Area';
    }

    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + days);
    const dateStr = deliveryDate.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' });

    setDeliveryResult({
      success: true,
      location,
      date: dateStr,
      cost,
      warehouse: days <= 2 ? 'Local Regional Fulfilment Center' : 'Central Warehouse (Nagpur)',
    });
  };

  // Mock store stock logic based on product name hash
  const getStoreStock = (storeName) => {
    const hash = (product.name.length + storeName.length) % 3;
    if (hash === 0) return { status: 'In Stock - On Display', class: 'in', count: 3 };
    if (hash === 1) return { status: 'In Stock (2 left)', class: 'in', count: 2 };
    return { status: 'Out of Stock - Order to Showroom', class: 'out', count: 0 };
  };

  // Curated premium background gradients for fallback visual cards
  const gradients = {
    sofa: 'linear-gradient(145deg, #1a2820, #2d4a38)',
    bed: 'linear-gradient(145deg, #1a1a12, #302e1a)',
    table: 'linear-gradient(145deg, #2a2018, #4a3828)',
    chair: 'linear-gradient(145deg, #1a1a2a, #2e2a40)',
    storage: 'linear-gradient(145deg, #0e1018, #1e2230)',
    decor: 'linear-gradient(145deg, #201a14, #362c20)',
  };

  const gradient = gradients[product.category] || 'linear-gradient(145deg, #1e1e1e, #2e2e2e)';

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-content__close" onClick={onClose}>✕</button>
        
        {/* Left Side Visual */}
        <div className="modal-content__img-wrap" style={{ background: product.image ? 'none' : gradient }}>
          {product.image ? (
            <img src={product.image} alt={product.name} />
          ) : (
            <div className="pcard__emo">{product.icon || '📦'}</div>
          )}
        </div>

        {/* Right Side Specs & Details */}
        <div className="modal-content__details">
          <div>
            <span className="modal-content__cat">{product.subcat || product.category}</span>
            <h2 className="modal-content__name">{product.name}</h2>
            <div className="modal-content__price">₹{Number(product.price).toLocaleString('en-IN')}</div>
            <p className="modal-content__desc">
              Experience the perfect blend of modern comfort and master craftsmanship. Designed for contemporary living spaces where luxury meets daily functionality.
            </p>
          </div>

          {/* Details Menu Tabs */}
          <div className="d-cats" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '8px' }}>
            <button 
              className={`d-cat ${activeTab === 'specs' ? 'active' : ''}`}
              onClick={() => setActiveTab('specs')}
            >
              Specs
            </button>
            <button 
              className={`d-cat ${activeTab === 'delivery' ? 'active' : ''}`}
              onClick={() => setActiveTab('delivery')}
            >
              Delivery Estimator
            </button>
            <button 
              className={`d-cat ${activeTab === 'stores' ? 'active' : ''}`}
              onClick={() => setActiveTab('stores')}
            >
              Store Stock Check
            </button>
          </div>

          {/* Specs Content */}
          {activeTab === 'specs' && (
            <div className="modal-content__spec">
              <div className="spec-item">
                <span className="spec-item__lbl">Material Structure</span>
                <span className="spec-item__val">{specs.material}</span>
              </div>
              <div className="spec-item">
                <span className="spec-item__lbl">Dimensions</span>
                <span className="spec-item__val">{specs.dimensions}</span>
              </div>
              <div className="spec-item">
                <span className="spec-item__lbl">Weight Load</span>
                <span className="spec-item__val">{specs.weight}</span>
              </div>
              <div className="spec-item">
                <span className="spec-item__lbl">Warranty & Care</span>
                <span className="spec-item__val">{specs.warranty}</span>
              </div>
            </div>
          )}

          {/* Delivery Estimator Content */}
          {activeTab === 'delivery' && (
            <div className="p-avail" style={{ marginTop: 0, paddingTop: 0, border: 'none' }}>
              <p className="p-avail__title">Calculate Shipping & Arrival Date</p>
              <form onSubmit={handleCheckDelivery} className="p-avail__input-wrap">
                <input 
                  type="text" 
                  maxLength={6} 
                  className="p-avail__input" 
                  placeholder="Enter 6-digit Pincode (e.g. 400001)" 
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                />
                <button type="submit" className="p-avail__btn">Check</button>
              </form>

              {deliveryResult && (
                <div className="p-avail__res">
                  {deliveryResult.error ? (
                    <span style={{ color: 'var(--red)' }}>{deliveryResult.error}</span>
                  ) : (
                    <div>
                      <div style={{ marginBottom: '6px' }}>
                        📍 Zone: <strong>{deliveryResult.location}</strong>
                      </div>
                      <div style={{ color: 'var(--gold)', fontWeight: 700, marginBottom: '6px' }}>
                        🚚 Expected Delivery: {deliveryResult.date}
                      </div>
                      <div style={{ marginBottom: '6px' }}>
                        🏷️ Shipping Rate: <strong>{deliveryResult.cost}</strong>
                      </div>
                      <div style={{ fontSize: '.68rem', opacity: 0.6 }}>
                        Origin: {deliveryResult.warehouse}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Showroom Stock Content */}
          {activeTab === 'stores' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <p className="p-avail__title" style={{ marginBottom: '4px' }}>In-Showroom Availability</p>
              {stores.length === 0 ? (
                <p style={{ fontSize: '.76rem', color: 'var(--grey)' }}>No physical showrooms loaded.</p>
              ) : (
                stores.map((store) => {
                  const stock = getStoreStock(store.name);
                  return (
                    <div key={store.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.02)', padding: '10px 14px', border: '1px solid var(--border)' }}>
                      <div>
                        <div style={{ fontSize: '.78rem', fontWeight: 600, color: 'var(--cream)' }}>{store.name}</div>
                        <div style={{ fontSize: '.68rem', color: 'var(--grey)' }}>{store.address.split(',')[0]}</div>
                      </div>
                      <div className={`loc-card__stock ${stock.class}`} style={{ fontSize: '.76rem' }}>
                        {stock.status}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {/* Modal Action CTA */}
          <div style={{ marginTop: 'auto', display: 'flex', gap: '10px' }}>
            <button 
              className="btn btn-gold" 
              style={{ flex: 1 }}
              onClick={() => {
                onAddCart(product);
                onClose();
              }}
            >
              Add to Cart
            </button>
            <button className="btn btn-ghost" onClick={onClose}>Close</button>
          </div>
        </div>
      </div>
    </div>
  );
}
