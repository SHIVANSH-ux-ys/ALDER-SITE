import React, { useState } from 'react';

export default function ProductCard({ product, onAddCart, onViewDetails, isWide, isTall }) {
  const [added, setAdded] = useState(false);

  const handleAdd = (e) => {
    e.stopPropagation();
    onAddCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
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

  const cardClass = `pcard reveal in ${isWide ? 'pcard--wide' : ''} ${isTall ? 'pcard--tall' : ''}`;

  return (
    <div className={cardClass} onClick={() => onViewDetails(product)}>
      <div className="pcard__img" style={{ background: product.image ? 'none' : gradient }}>
        {product.image ? (
          <img src={product.image} alt={product.name} loading="lazy" />
        ) : (
          <div className="pcard__emo">{product.icon || '📦'}</div>
        )}
        
        {product.tag && (
          <span className={`pcard__tag ${product.tag === 'New' ? 'tag-new' : product.tag.includes('%') || product.tag.includes('-') ? 'tag-sale' : ''}`}>
            {product.tag}
          </span>
        )}
      </div>
      
      <div className="pcard__info">
        <span className="pcard__cat">{product.subcat || product.category}</span>
        <h3 className="pcard__name">{product.name}</h3>
        <div className="pcard__bot">
          <span className="pcard__price">₹{Number(product.price).toLocaleString('en-IN')}</span>
          <button 
            className={`pcard__add ${added ? 'added' : ''}`} 
            onClick={handleAdd}
            aria-label="Add to cart"
          >
            {added ? '✓' : '+'}
          </button>
        </div>
      </div>
    </div>
  );
}
