import React, { useState, useRef } from 'react';

export default function RoomDesigner({ inventory = {}, onAddMultipleToCart }) {
  const [roomItems, setRoomItems] = useState([]);
  const [activeCat, setActiveCat] = useState('sofa');
  const [roomStyle, setRoomStyle] = useState('dark');
  const [draggingId, setDraggingId] = useState(null);
  const canvasRef = useRef(null);

  const handleAddToRoom = (item) => {
    // Generate default visual positions (relative percentages within canvas)
    const randomOffset = (Math.random() - 0.5) * 15; // spread items slightly
    setRoomItems([
      ...roomItems,
      {
        ...item,
        id: Date.now() + Math.random(),
        x: 50 + randomOffset, // default center horizontal %
        y: 65 + (Math.random() - 0.5) * 10, // default floor height %
      }
    ]);
  };

  const handleRemoveFromRoom = (id, e) => {
    if (e) e.stopPropagation();
    setRoomItems(roomItems.filter(item => item.id !== id));
  };

  const handleClearRoom = () => {
    setRoomItems([]);
  };

  const handleSaveRoom = () => {
    const data = {
      style: roomStyle,
      items: roomItems.map(i => ({ name: i.name, price: i.price, x: i.x, y: i.y })),
      total: calculateTotal(),
    };
    const a = document.createElement('a');
    a.href = 'data:application/json,' + encodeURIComponent(JSON.stringify(data, null, 2));
    a.download = `alder-room-${roomStyle}.json`;
    a.click();
  };

  const handleShopRoom = () => {
    if (roomItems.length === 0) return;
    onAddMultipleToCart(roomItems);
  };

  const calculateTotal = () => {
    const num = roomItems.reduce((sum, item) => sum + parseFloat(item.price.replace(/[₹,]/g, '')), 0);
    return '₹' + num.toLocaleString('en-IN');
  };

  // Drag and Drop implementation
  const handleMouseDown = (id, e) => {
    e.preventDefault();
    setDraggingId(id);
  };

  const handleMouseMove = (e) => {
    if (draggingId === null || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    
    // Calculate percentage coordinates relative to canvas
    let x = ((e.clientX - rect.left) / rect.width) * 100;
    let y = ((e.clientY - rect.top) / rect.height) * 100;

    // Boundaries check to keep items inside canvas
    x = Math.max(5, Math.min(90, x));
    y = Math.max(10, Math.min(90, y));

    setRoomItems(roomItems.map(item => 
      item.id === draggingId ? { ...item, x, y } : item
    ));
  };

  const handleMouseUp = () => {
    setDraggingId(null);
  };

  const categories = [
    { id: 'sofa', label: 'Sofas' },
    { id: 'bed', label: 'Beds' },
    { id: 'table', label: 'Tables' },
    { id: 'chair', label: 'Chairs' },
    { id: 'storage', label: 'Storage' },
    { id: 'decor', label: 'Decor' },
  ];

  return (
    <section 
      className="designer" 
      id="designer"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
    >
      <div className="designer__hdr">
        <span className="eyebrow" style={{ display: 'block', textAlign: 'center', color: 'var(--gold)' }}>07 — Interactive Canvas</span>
        <h2 className="sec-title">Build Your <em>Dream Room</em></h2>
        <p className="decorsec__sub" style={{ textAlign: 'center' }}>Choose furniture, drag them around the canvas, and shop the complete styled look.</p>
      </div>

      <div className="designer__layout">
        {/* Category Picker */}
        <div className="d-picker">
          <p className="d-picker__title">Choose Furniture</p>
          <div className="d-cats" id="dCats">
            {categories.map(cat => (
              <button 
                key={cat.id} 
                className={`d-cat ${activeCat === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCat(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="d-items" id="dItems">
            {(inventory[activeCat] || []).map((item, index) => (
              <div 
                key={index} 
                className="d-item" 
                onClick={() => handleAddToRoom(item)}
              >
                <div className="d-item__ico">{item.icon}</div>
                <div className="d-item__info">
                  <span className="d-item__name">{item.name}</span>
                  <span className="d-item__price">{item.price}</span>
                </div>
                <button 
                  className="d-item__add" 
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAddToRoom(item);
                  }}
                >
                  +
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Visual Room Canvas */}
        <div className="d-canvas">
          <div 
            ref={canvasRef}
            className="d-room" 
            id="dRoom" 
            data-sty={roomStyle}
          >
            <div className="d-room__wall" id="dWall"></div>
            <div className="d-room__floor" id="dFloor"></div>
            <div className="d-room__win"></div>
            
            {roomItems.length === 0 && (
              <div className="d-drop" id="dDrop">
                <div className="d-drop__ico">+</div>
                <p>Click items to add them<br/><small>to your room</small></p>
              </div>
            )}

            <div className="d-placed" id="dPlaced">
              {roomItems.map(item => (
                <div 
                  key={item.id}
                  className="placed-it" 
                  title={item.name}
                  style={{ 
                    position: 'absolute',
                    left: `${item.x}%`, 
                    top: `${item.y}%`,
                    transform: 'translate(-50%, -50%)',
                    zIndex: Math.round(item.y) // natural depth ordering based on vertical height
                  }}
                  onMouseDown={(e) => handleMouseDown(item.id, e)}
                >
                  <div className="placed-it__ico">{item.icon}</div>
                  <button className="placed-it__rm" onClick={(e) => handleRemoveFromRoom(item.id, e)}>✕</button>
                </div>
              ))}
            </div>
          </div>

          <div className="d-ctrl">
            <button className="d-ctrl-btn" id="clearRm" onClick={handleClearRoom}>🗑️ Clear</button>
            <button className="d-ctrl-btn" id="saveRm" onClick={handleSaveRoom}>💾 Save Layout</button>
            <div className="d-sty-wrap">
              <label>Room Vibe</label>
              <select id="rmSty" value={roomStyle} onChange={(e) => setRoomStyle(e.target.value)}>
                <option value="dark">Dark Moody</option>
                <option value="minimal">Minimal</option>
                <option value="warm">Warm Wood</option>
                <option value="luxury">Luxury Gold</option>
              </select>
            </div>
          </div>
        </div>

        {/* Room Design Pricing Summary */}
        <div className="d-sum">
          <p className="d-sum__title">Your Curated Room</p>
          <div className="d-sum__list" id="dSumList">
            {roomItems.length === 0 ? (
              <p className="d-sum__empty">Your room is empty.<br/>Add some furniture!</p>
            ) : (
              roomItems.map(item => (
                <div key={item.id} className="sum-item">
                  <div className="sum-item__l">
                    <div className="sum-item__ico">{item.icon}</div>
                    <div className="sum-item__name" style={{ fontSize: '.72rem', maxWidth: '110px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.name}</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <div className="sum-item__price" style={{ fontSize: '.7rem' }}>{item.price}</div>
                    <button className="sum-item__rm" onClick={(e) => handleRemoveFromRoom(item.id, e)}>✕</button>
                  </div>
                </div>
              ))
            )}
          </div>
          <div className="d-sum__total">
            <span>Room Total</span>
            <strong id="dTotal">{calculateTotal()}</strong>
          </div>
          <button 
            className="d-order" 
            id="dOrder" 
            onClick={handleShopRoom}
            disabled={roomItems.length === 0}
            style={{ opacity: roomItems.length === 0 ? 0.5 : 1, cursor: roomItems.length === 0 ? 'not-allowed' : 'pointer' }}
          >
            Shop This Room
          </button>
        </div>
      </div>
    </section>
  );
}
