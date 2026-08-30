import React, { useState } from 'react';

export default function CartSidebar({ isOpen, onClose, cartItems = [], onRemoveItem, stores = [] }) {
  const [deliveryMethod, setDeliveryMethod] = useState('shipping'); // 'shipping' | 'pickup'
  const [selectedStoreId, setSelectedStoreId] = useState(stores[0]?.id || '');
  const [shippingMethod, setShippingMethod] = useState('standard'); // 'standard' | 'whiteglove'
  const [checkoutStep, setCheckoutStep] = useState('cart'); // 'cart' | 'checkout' | 'success'

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [pincode, setPincode] = useState('');
  const [address, setAddress] = useState('');

  const calculateSubtotal = () => {
    return cartItems.reduce((sum, item) => sum + parseFloat(item.price.toString().replace(/[₹,]/g, '')), 0);
  };

  const calculateShippingCost = () => {
    if (deliveryMethod === 'pickup') return 0;
    const subtotal = calculateSubtotal();
    if (subtotal > 49999) return 0; // free shipping on big orders
    return shippingMethod === 'whiteglove' ? 2500 : 999;
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateShippingCost();
  };

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || (deliveryMethod === 'shipping' && (!address || !pincode))) {
      alert('Please fill out all required fields.');
      return;
    }
    setCheckoutStep('success');
  };

  const resetCheckout = () => {
    setCheckoutStep('cart');
    setName('');
    setEmail('');
    setPincode('');
    setAddress('');
  };

  const selectedStore = stores.find(s => s.id === Number(selectedStoreId));

  return (
    <>
      {/* Sidebar Backdrop Overlay */}
      <div className={`cart-bg ${isOpen ? 'show' : ''}`} onClick={() => { resetCheckout(); onClose(); }}></div>

      {/* Cart Sidebar Drawer */}
      <div className={`cart-sb ${isOpen ? 'open' : ''}`}>
        <div className="cart-sb__hdr">
          <h3>
            {checkoutStep === 'cart' && 'Your Cart'}
            {checkoutStep === 'checkout' && 'Secure Checkout'}
            {checkoutStep === 'success' && 'Order Placed!'}
          </h3>
          <button onClick={() => { resetCheckout(); onClose(); }}>✕</button>
        </div>

        {/* STEP 1: CART DISPLAY */}
        {checkoutStep === 'cart' && (
          <>
            <div className="cart-sb__items">
              {cartItems.length === 0 ? (
                <p className="cart-empty">Your cart is empty.</p>
              ) : (
                cartItems.map((item) => (
                  <div key={item.id} className="cart-item">
                    <div className="cart-item__ico">{item.icon}</div>
                    <div className="cart-item__info">
                      <div className="cart-item__name">{item.name}</div>
                      <div className="cart-item__price">{item.price}</div>
                    </div>
                    <button className="cart-item__rm" onClick={() => onRemoveItem(item.id)}>✕</button>
                  </div>
                ))
              )}

              {cartItems.length > 0 && (
                <div style={{ marginTop: '20px', borderTop: '1px solid var(--border)', paddingTop: '15px' }}>
                  {/* Delivery Mode Choice */}
                  <label className="spec-item__lbl" style={{ marginBottom: '8px', display: 'block' }}>Delivery Mode</label>
                  <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
                    <button 
                      className={`d-cat ${deliveryMethod === 'shipping' ? 'active' : ''}`}
                      style={{ flex: 1, padding: '8px' }}
                      onClick={() => setDeliveryMethod('shipping')}
                    >
                      🚚 Shipping
                    </button>
                    <button 
                      className={`d-cat ${deliveryMethod === 'pickup' ? 'active' : ''}`}
                      style={{ flex: 1, padding: '8px' }}
                      onClick={() => setDeliveryMethod('pickup')}
                    >
                      🏪 Store Pickup
                    </button>
                  </div>

                  {/* Shipping Details */}
                  {deliveryMethod === 'shipping' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      <label className="spec-item__lbl">Shipping Option</label>
                      <select 
                        className="p-avail__input" 
                        value={shippingMethod} 
                        onChange={(e) => setShippingMethod(e.target.value)}
                        style={{ padding: '8px', width: '100%' }}
                      >
                        <option value="standard">Standard Delivery ({calculateSubtotal() > 49999 ? 'Free' : '₹999'})</option>
                        <option value="whiteglove">Premium White-Glove Assembly (₹2,500)</option>
                      </select>
                    </div>
                  )}

                  {/* Pickup Details */}
                  {deliveryMethod === 'pickup' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      <label className="spec-item__lbl">Select Showroom</label>
                      <select 
                        className="p-avail__input" 
                        value={selectedStoreId} 
                        onChange={(e) => setSelectedStoreId(e.target.value)}
                        style={{ padding: '8px', width: '100%' }}
                      >
                        {stores.map(store => (
                          <option key={store.id} value={store.id}>{store.name}</option>
                        ))}
                      </select>
                      {selectedStore && (
                        <div style={{ fontSize: '.72rem', color: 'var(--grey)', lineHeight: 1.4, padding: '4px' }}>
                          📍 Address: {selectedStore.address}
                          <br />
                          🕒 Hours: {selectedStore.hours}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="cart-sb__ftr">
              <div className="cart-sb__total" style={{ marginBottom: '8px' }}>
                <span>Subtotal</span>
                <span>₹{calculateSubtotal().toLocaleString('en-IN')}</span>
              </div>
              
              {deliveryMethod === 'shipping' && (
                <div className="cart-sb__total" style={{ marginBottom: '8px', fontSize: '.72rem' }}>
                  <span>Shipping Cost</span>
                  <span>{calculateShippingCost() === 0 ? 'FREE' : `₹${calculateShippingCost().toLocaleString('en-IN')}`}</span>
                </div>
              )}

              <div className="cart-sb__total" style={{ borderTop: '1px solid var(--border)', paddingTop: '10px' }}>
                <span>Total</span>
                <strong>₹{calculateTotal().toLocaleString('en-IN')}</strong>
              </div>

              <button 
                className="cart-sb__chk" 
                onClick={() => setCheckoutStep('checkout')}
                disabled={cartItems.length === 0}
                style={{ opacity: cartItems.length === 0 ? 0.5 : 1, cursor: cartItems.length === 0 ? 'not-allowed' : 'pointer' }}
              >
                Proceed to Checkout →
              </button>
            </div>
          </>
        )}

        {/* STEP 2: CHECKOUT DETAIL FORM */}
        {checkoutStep === 'checkout' && (
          <form onSubmit={handleCheckoutSubmit} style={{ display: 'flex', flexDirection: 'column', flex: 1, padding: '24px', overflowY: 'auto' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', flex: 1 }}>
              <p style={{ fontSize: '.8rem', color: 'var(--grey)' }}>
                Please fill in your billing and delivery details.
              </p>
              
              <div>
                <label className="spec-item__lbl" style={{ marginBottom: '4px', display: 'block' }}>Full Name *</label>
                <input 
                  type="text" 
                  required
                  className="p-avail__input" 
                  placeholder="John Doe" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={{ width: '100%', padding: '10px' }}
                />
              </div>

              <div>
                <label className="spec-item__lbl" style={{ marginBottom: '4px', display: 'block' }}>Email Address *</label>
                <input 
                  type="email" 
                  required
                  className="p-avail__input" 
                  placeholder="john@example.com" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{ width: '100%', padding: '10px' }}
                />
              </div>

              {deliveryMethod === 'shipping' ? (
                <>
                  <div>
                    <label className="spec-item__lbl" style={{ marginBottom: '4px', display: 'block' }}>Delivery Address *</label>
                    <textarea 
                      required
                      className="p-avail__input" 
                      placeholder="123 Luxury Avenue, Apartment 4B" 
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      style={{ width: '100%', padding: '10px', height: '60px', fontFamily: 'inherit', resize: 'none' }}
                    />
                  </div>

                  <div>
                    <label className="spec-item__lbl" style={{ marginBottom: '4px', display: 'block' }}>Pincode *</label>
                    <input 
                      type="text" 
                      required
                      maxLength={6}
                      className="p-avail__input" 
                      placeholder="400001" 
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      style={{ width: '100%', padding: '10px' }}
                    />
                  </div>
                </>
              ) : (
                <div style={{ padding: '12px', background: 'var(--gold-glow)', border: '1px solid var(--border-gold)', fontSize: '.76rem', color: 'var(--cream-dim)' }}>
                  🏪 Selected pickup showroom: <strong>{selectedStore?.name}</strong>
                  <br />
                  Please present your order ID at the desk during open hours.
                </div>
              )}

              <div style={{ marginTop: '10px', borderTop: '1px solid var(--border)', paddingTop: '15px' }}>
                <p className="spec-item__lbl" style={{ marginBottom: '4px' }}>Order Total Summary</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.8rem', color: 'var(--cream)', fontWeight: 600 }}>
                  <span>Total Amount Due</span>
                  <span style={{ color: 'var(--gold)' }}>₹{calculateTotal().toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px', marginTop: '20px' }}>
              <button 
                type="button" 
                className="btn btn-ghost" 
                style={{ flex: 1, padding: '12px' }}
                onClick={() => setCheckoutStep('cart')}
              >
                Back
              </button>
              <button 
                type="submit" 
                className="btn btn-gold" 
                style={{ flex: 1, padding: '12px' }}
              >
                Place Order
              </button>
            </div>
          </form>
        )}

        {/* STEP 3: ORDER SUCCESS DISPLAY */}
        {checkoutStep === 'success' && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 1, padding: '30px', textAlign: 'center' }}>
            <span style={{ fontSize: '4.5rem', marginBottom: '20px', display: 'block', filter: 'drop-shadow(0 4px 10px rgba(8a, 154, 111, 0.4))' }}>🎉</span>
            <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', color: 'var(--gold)', marginBottom: '12px' }}>Thank You for Shopping!</h4>
            <p style={{ fontSize: '.82rem', color: 'var(--cream-dim)', lineHeight: 1.6, marginBottom: '24px' }}>
              Your order has been placed successfully. A confirmation email was sent to <strong>{email}</strong>.
            </p>
            <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border)', padding: '15px', width: '100%', fontSize: '.72rem', color: 'var(--grey)', textAlign: 'left', lineHeight: 1.5, marginBottom: '30px' }}>
              <div>📦 Order ID: <strong>ALD-{(Date.now() % 1000000).toString().padStart(6, '0')}</strong></div>
              <div>👤 Customer: {name}</div>
              <div>🎟️ Fulfillment: {deliveryMethod === 'shipping' ? `Home delivery to Pincode ${pincode}` : `Showroom Pick-up (${selectedStore?.name})`}</div>
            </div>
            <button 
              className="btn btn-light" 
              style={{ width: '100%' }}
              onClick={() => {
                resetCheckout();
                onClose();
              }}
            >
              Continue Browsing
            </button>
          </div>
        )}
      </div>
    </>
  );
}
