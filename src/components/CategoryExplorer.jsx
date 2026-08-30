import React, { useState } from 'react';
import ProductCard from './ProductCard';

export default function CategoryExplorer({ category, products = [], onBack, onAddCart, onViewDetails, stores = [] }) {
  const [selectedColor, setSelectedColor] = useState('all');
  const [priceFilter, setPriceFilter] = useState('all'); // 'all' | 'under40' | '40to80' | 'over80'
  const [sortBy, setSortBy] = useState('none'); // 'none' | 'lowToHigh' | 'highToLow'

  // Filter products by active category
  const categoryProducts = products.filter(p => p.category === category);

  // Extract unique colors for filter UI
  const colors = ['all', 'green', 'cream', 'wood', 'black', 'grey', 'red'];

  // Apply filters
  let filteredProducts = categoryProducts.filter(product => {
    // Color filter
    const matchColor = selectedColor === 'all' || product.color === selectedColor;
    
    // Price filter
    let matchPrice = true;
    const priceNum = Number(product.price);
    if (priceFilter === 'under40') {
      matchPrice = priceNum < 40000;
    } else if (priceFilter === '40to80') {
      matchPrice = priceNum >= 40000 && priceNum <= 80000;
    } else if (priceFilter === 'over80') {
      matchPrice = priceNum > 80000;
    }

    return matchColor && matchPrice;
  });

  // Apply sorting
  if (sortBy === 'lowToHigh') {
    filteredProducts.sort((a, b) => Number(a.price) - Number(b.price));
  } else if (sortBy === 'highToLow') {
    filteredProducts.sort((a, b) => Number(b.price) - Number(a.price));
  }

  const categoryLabels = {
    sofa: 'Sofas Collection',
    bed: 'Beds & Sleep Systems',
    table: 'Tables & Surfaces',
    chair: 'Chairs & Accent Seating',
    storage: 'Storage & Shelves',
    decor: 'Curated Decor Pieces'
  };

  return (
    <section className="fsec" style={{ minHeight: '90vh', paddingTop: '110px', background: 'var(--bg)' }}>
      {/* Category Explorer Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px', borderBottom: '1px solid var(--border)', paddingBottom: '20px' }}>
        <div>
          <button 
            onClick={onBack} 
            style={{ background: 'none', border: 'none', color: 'var(--gold)', fontFamily: 'var(--font-ui)', fontSize: '.7rem', letterSpacing: '2px', textTransform: 'uppercase', cursor: 'pointer', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            ← Back to Home
          </button>
          <h2 className="sec-title" style={{ color: 'var(--cream)' }}>
            Explore <em>{categoryLabels[category] || category}</em>
          </h2>
        </div>
        <div style={{ fontSize: '.74rem', color: 'var(--grey)' }}>
          Showing {filteredProducts.length} designs
        </div>
      </div>

      {/* Filter and Sorting Controls Toolbar */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px', background: 'var(--bg-card)', border: '1px solid var(--border)', padding: '24px', marginBottom: '40px' }}>
        
        {/* Color Filter */}
        <div>
          <label className="spec-item__lbl" style={{ marginBottom: '10px', display: 'block' }}>Filter by Color</label>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {colors.map(color => (
              <button
                key={color}
                onClick={() => setSelectedColor(color)}
                className={`d-cat ${selectedColor === color ? 'active' : ''}`}
                style={{ 
                  fontSize: '.54rem', 
                  padding: '4px 10px',
                  textTransform: 'capitalize',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px'
                }}
              >
                {color !== 'all' && (
                  <span style={{ 
                    width: '7px', 
                    height: '7px', 
                    borderRadius: '50%', 
                    background: color === 'wood' ? '#8B5A2B' : color === 'cream' ? '#FFFDD0' : color,
                    border: '1px solid rgba(255,255,255,0.1)'
                  }} />
                )}
                {color}
              </button>
            ))}
          </div>
        </div>

        {/* Price Range Filter */}
        <div>
          <label className="spec-item__lbl" style={{ marginBottom: '10px', display: 'block' }}>Filter by Price</label>
          <select 
            value={priceFilter} 
            onChange={(e) => setPriceFilter(e.target.value)}
            className="p-avail__input"
            style={{ padding: '8px', width: '100%', fontSize: '.74rem' }}
          >
            <option value="all">All Prices</option>
            <option value="under40">Under ₹40,000</option>
            <option value="40to80">₹40,000 - ₹80,000</option>
            <option value="over80">Over ₹80,000</option>
          </select>
        </div>

        {/* Sorting selector */}
        <div>
          <label className="spec-item__lbl" style={{ marginBottom: '10px', display: 'block' }}>Sort by Price</label>
          <select 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
            className="p-avail__input"
            style={{ padding: '8px', width: '100%', fontSize: '.74rem' }}
          >
            <option value="none">No Sorting</option>
            <option value="lowToHigh">Price: Low to High</option>
            <option value="highToLow">Price: High to Low</option>
          </select>
        </div>

      </div>

      {/* Filtered Grid Display */}
      {filteredProducts.length === 0 ? (
        <div style={{ textAlignment: 'center', padding: '80px 20px', border: '1px dashed var(--border)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <span style={{ fontSize: '3rem', marginBottom: '12px' }}>🔍</span>
          <p style={{ color: 'var(--cream-dim)', fontFamily: 'var(--font-display)', fontSize: '1.2rem', marginBottom: '8px' }}>No matches found</p>
          <p style={{ color: 'var(--grey)', fontSize: '.8rem' }}>Try clearing your color filters or adjusting the price range selection.</p>
          <button 
            className="btn btn-ghost" 
            style={{ marginTop: '20px', padding: '10px 24px' }}
            onClick={() => {
              setSelectedColor('all');
              setPriceFilter('all');
              setSortBy('none');
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="pgrid pgrid-4">
          {filteredProducts.map(product => (
            <ProductCard 
              key={product.id}
              product={product} 
              onAddCart={onAddCart}
              onViewDetails={onViewDetails}
            />
          ))}
        </div>
      )}
    </section>
  );
}
