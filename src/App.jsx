import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';
import StoreLocator from './components/StoreLocator';
import RoomDesigner from './components/RoomDesigner';
import CartSidebar from './components/CartSidebar';
import CategoryExplorer from './components/CategoryExplorer';

// COMPLETE PRODUCT DATA WITH DYNAMIC GENERATED IMAGES AND COLOR PROPERTY FOR FILTERING
const products = [
  // sofas
  { id: 's1', name: 'Velvet Haven Sofa', price: 89999, category: 'sofa', subcat: '3-Seater', image: '/images/velvet_haven.jpg', icon: '🛋️', tag: 'Bestseller', color: 'green' },
  { id: 's2', name: 'Arc Cloud Sectional', price: 124999, category: 'sofa', subcat: 'L-Shaped Sectional', image: '/images/arc_cloud.jpg', icon: '🛋️', tag: 'New', color: 'cream' },
  { id: 's3', name: 'Milo Loveseat', price: 54999, category: 'sofa', subcat: '2-Seater', icon: '🛋️', color: 'grey' },
  { id: 's4', name: 'Linen Cloud Sofa', price: 74999, category: 'sofa', subcat: '3-Seater Linen', icon: '🛋️', tag: '-20%', color: 'wood' },
  
  // beds
  { id: 'b1', name: 'Arch Platform Bed', price: 68999, category: 'bed', subcat: 'King Size', image: '/images/arch_platform.jpg', icon: '🛏️', tag: 'Top Rated', color: 'cream' },
  { id: 'b2', name: 'Boucle Cloud Bed', price: 92000, category: 'bed', subcat: 'Queen Upholstered', icon: '🛏️', tag: 'New', color: 'cream' },
  { id: 'b3', name: 'Walnut Frame Bed', price: 55499, category: 'bed', subcat: 'Solid Walnut', icon: '🛏️', color: 'wood' },
  { id: 'b4', name: 'Canopy Dream Bed', price: 110000, category: 'bed', subcat: 'Canopy King', icon: '🛏️', tag: '-15%', color: 'black' },
  
  // tables
  { id: 't1', name: 'Onyx Dining Table', price: 135000, category: 'table', subcat: '8-Seater Dining', image: '/images/onyx_dining.jpg', icon: '🍽️', tag: "Editor's Pick", color: 'black' },
  { id: 't2', name: 'Travertine Coffee Table', price: 42999, category: 'table', subcat: 'Coffee Table', icon: '🪨', tag: 'New', color: 'cream' },
  { id: 't3', name: 'Oak Console Table', price: 28500, category: 'table', subcat: 'Console', icon: '🪵', color: 'wood' },
  { id: 't4', name: 'Marble Side Table', price: 18999, category: 'table', subcat: 'Side Table', icon: '⬛', tag: '-25%', color: 'black' },
  
  // chairs
  { id: 'c1', name: 'Egg Pod Chair', price: 38000, category: 'chair', subcat: 'Accent Chair', icon: '🪑', tag: 'Iconic', color: 'red' },
  { id: 'c2', name: 'Boucle Papasan', price: 22999, category: 'chair', subcat: 'Papasan Chair', icon: '🪑', tag: 'New', color: 'cream' },
  { id: 'c3', name: 'Woven Rattan', price: 19500, category: 'chair', subcat: 'Rattan Dining', icon: '🪑', color: 'wood' },
  { id: 'c4', name: 'Velvet Wingback', price: 44999, category: 'chair', subcat: 'Wingback', icon: '🪑', tag: 'Customizable', color: 'red' },
  
  // storage
  { id: 'st1', name: 'Modular Shelves', price: 32999, category: 'storage', subcat: 'Bookshelf', icon: '📚', tag: 'Popular', color: 'wood' },
  { id: 'st2', name: 'Fluted Wardrobe', price: 78000, category: 'storage', subcat: '3-Door Wardrobe', icon: '🚪', tag: 'New', color: 'wood' },
  { id: 'st3', name: 'Cane TV Unit', price: 24500, category: 'storage', subcat: 'TV Unit', icon: '📺', color: 'wood' },
  { id: 'st4', name: 'Sideboard Cabinet', price: 41000, category: 'storage', subcat: 'Sideboard', icon: '🗄️', tag: '-12%', color: 'black' }
];

const decorStyles = [
  { id: 'minimal', name: 'Clean Slate', tag: 'Minimal', desc: 'Neutral tones, clean lines, zero clutter. Breathing space as a design choice.', color: '#d0c9c0', tableColor: '#bbb4a8', plantColor: '#7a8a68', bg: 'linear-gradient(160deg,#f5f0e8,#e0d8cc)', rmSty: 'minimal' },
  { id: 'japandi', name: 'Wabi Sabi', tag: 'Japandi', desc: 'Japanese-Scandinavian harmony. Organic materials, warm neutrals, quiet beauty.', color: '#4a3c28', tableColor: '#3a3020', plantColor: '#506840', bg: 'linear-gradient(160deg,#2a2418,#1a1810)', rmSty: 'warm' },
  { id: 'boho', name: 'Free Spirit', tag: 'Boho', desc: 'Layered textures, earthy hues, and handcrafted imperfections. Beautifully curated chaos.', color: '#7a5030', tableColor: '#604028', plantColor: '#6a8040', bg: 'linear-gradient(160deg,#3a2818,#5c3820)', rmSty: 'warm' },
  { id: 'industrial', name: 'Raw Edge', tag: 'Industrial', desc: 'Exposed metals, concrete finishes, and masculine tones. Urban loft reimagined.', color: '#383838', tableColor: '#2a2a2a', plantColor: '#4a5030', bg: 'linear-gradient(160deg,#1a1a1a,#2e2a24)', rmSty: 'dark' },
  { id: 'luxury', name: 'Gold Standard', tag: 'Luxury', desc: 'Rich velvets, gold accents, sculptural pieces. Because you deserve the best.', color: '#2a2010', tableColor: '#1e1808', plantColor: '#404820', bg: 'linear-gradient(160deg,#100c08,#201808)', rmSty: 'luxury', showStar: true },
  { id: 'nordic', name: 'Nordic Calm', tag: 'Minimal', desc: 'Scandinavian simplicity meets warmth. Light woods and soft whites that breathe.', color: '#c4bdb5', tableColor: '#b4ada5', plantColor: '#8a9878', bg: 'linear-gradient(160deg,#e8e4de,#d8d0c8)', rmSty: 'minimal' }
];

// PHYSICAL SHOWROOMS DATA
const stores = [
  { 
    id: 1, 
    name: 'ALDER Flagship Mumbai', 
    address: '12, Apollo Bunder, Colaba, Mumbai, Maharashtra - 400001', 
    hours: '10:00 AM - 09:00 PM', 
    phone: '+91 22 4586 1120', 
    coordinates: { x: 42, y: 76 } 
  },
  { 
    id: 2, 
    name: 'ALDER Studio Bangalore', 
    address: '498, 100 Feet Road, Indiranagar, Bengaluru, Karnataka - 560038', 
    hours: '11:00 AM - 08:30 PM', 
    phone: '+91 80 2933 5020', 
    coordinates: { x: 55, y: 64 } 
  },
  { 
    id: 3, 
    name: 'ALDER Gallery Delhi', 
    address: 'Shop 28, DLF Avenue Mall, Saket, New Delhi - 110017', 
    hours: '10:00 AM - 09:00 PM', 
    phone: '+91 11 6599 4480', 
    coordinates: { x: 35, y: 38 } 
  }
];

// ROOM DESIGNER INVENTORY
const designerInventory = {
  sofa: [
    { name: 'Velvet Haven', price: '₹89,999', icon: '🛋️' },
    { name: 'Arc Cloud Sectional', price: '₹1,24,999', icon: '🛋️' },
    { name: 'Milo Loveseat', price: '₹54,999', icon: '🛋️' },
    { name: 'Linen Cloud', price: '₹74,999', icon: '🛋️' },
  ],
  bed: [
    { name: 'Arch Platform', price: '₹68,999', icon: '🛏️' },
    { name: 'Boucle Cloud', price: '₹92,000', icon: '🛏️' },
    { name: 'Walnut Frame', price: '₹55,499', icon: '🛏️' },
    { name: 'Canopy Dream', price: '₹1,10,000', icon: '🛏️' },
  ],
  table: [
    { name: 'Onyx Dining Table', price: '₹1,35,000', icon: '🍽️' },
    { name: 'Travertine Coffee', price: '₹42,999', icon: '🪨' },
    { name: 'Oak Console', price: '₹28,500', icon: '🪵' },
    { name: 'Marble Side Table', price: '₹18,999', icon: '⬛' },
  ],
  chair: [
    { name: 'Egg Pod Chair', price: '₹38,000', icon: '🪑' },
    { name: 'Boucle Papasan', price: '₹22,999', icon: '🪑' },
    { name: 'Woven Rattan', price: '₹19,500', icon: '🪑' },
    { name: 'Velvet Wingback', price: '₹44,999', icon: '🪑' },
  ],
  storage: [
    { name: 'Modular Shelves', price: '₹32,999', icon: '📚' },
    { name: 'Fluted Wardrobe', price: '₹78,000', icon: '🚪' },
    { name: 'Cane TV Unit', price: '₹24,500', icon: '📺' },
    { name: 'Sideboard Cabinet', price: '₹41,000', icon: '🗄️' },
  ],
  decor: [
    { name: 'Monstera Plant', price: '₹1,299', icon: '🌿' },
    { name: 'Floor Lamp', price: '₹6,999', icon: '💡' },
    { name: 'Wall Mirror', price: '₹4,500', icon: '🪞' },
    { name: 'Ceramic Vase', price: '₹2,199', icon: '🏺' },
    { name: 'Abstract Canvas', price: '₹8,999', icon: '🖼️' },
    { name: 'Throw Rug', price: '₹3,499', icon: '🟫' },
  ]
};

export default function App() {
  const [cart, setCart] = useState([]);
  const [activeTab, setActiveTab] = useState('shop'); // 'shop' | 'designer' | 'stores' | 'explorer'
  const [explorerCategory, setExplorerCategory] = useState('sofa');
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isWishlistActive, setIsWishlistActive] = useState(false);
  const [decorFilter, setDecorFilter] = useState('all');

  // Custom cursor movement handler
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [followerPos, setFollowerPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const follow = () => {
      setFollowerPos(prev => ({
        x: prev.x + (mousePos.x - prev.x) * 0.1,
        y: prev.y + (mousePos.y - prev.y) * 0.1
      }));
    };
    const frameId = requestAnimationFrame(follow);
    return () => cancelAnimationFrame(frameId);
  }, [mousePos]);

  // Cart actions
  const handleAddCart = (product) => {
    const cartItem = {
      id: Date.now() + Math.random(),
      name: product.name,
      price: product.price.toString().startsWith('₹') ? product.price : `₹${product.price}`,
      icon: product.icon || '🛋️'
    };
    setCart([...cart, cartItem]);
    setCartOpen(true);
  };

  const handleAddMultipleToCart = (items) => {
    const newItems = items.map(item => ({
      id: Date.now() + Math.random(),
      name: item.name,
      price: item.price,
      icon: item.icon
    }));
    setCart([...cart, ...newItems]);
    setCartOpen(true);
  };

  const handleRemoveCartItem = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  // Navigations
  const handleTabChange = (tabName) => {
    setActiveTab(tabName);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Open explorer tab directly
  const handleOpenExplorer = (categoryName) => {
    setExplorerCategory(categoryName);
    handleTabChange('explorer');
  };

  // Search logic
  const handleTagClick = (tagText) => {
    setSearchQuery(tagText);
  };

  const searchResults = products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (p.subcat && p.subcat.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleSearchSubmit = (product) => {
    setSearchOpen(false);
    setSelectedProduct(product);
  };

  return (
    <div className="custom-cursor">
      {/* Custom Cursor Followers */}
      {window.innerWidth > 1024 && (
        <>
          <div className="cursor" style={{ left: `${mousePos.x}px`, top: `${mousePos.y}px` }}></div>
          <div className="cursor-follower" style={{ left: `${followerPos.x}px`, top: `${followerPos.y}px` }}></div>
        </>
      )}

      {/* Navigation Header */}
      <Navbar 
        cartCount={cart.length}
        onCartOpen={() => setCartOpen(true)}
        onSearchOpen={() => setSearchOpen(true)}
        onWishlistToggle={() => setIsWishlistActive(!isWishlistActive)}
        isWishlistActive={isWishlistActive}
        onTabChange={handleTabChange}
        activeTab={activeTab}
      />

      {/* TAB 1: E-SHOP CATALOG PAGE */}
      {activeTab === 'shop' && (
        <>
          <Hero 
            onExploreClick={() => {
              const target = document.getElementById('sofas');
              if (target) target.scrollIntoView({ behavior: 'smooth' });
            }}
            onDesignClick={() => handleTabChange('designer')}
          />

          {/* Scrolling Marquee */}
          <div className="marquee">
            <div className="marquee__track">
              <span>SOFAS</span><span className="dot">✦</span><span>BEDS</span><span className="dot">✦</span>
              <span>DINING</span><span className="dot">✦</span><span>CHAIRS</span><span className="dot">✦</span>
              <span>STORAGE</span><span className="dot">✦</span><span>LIGHTING</span><span className="dot">✦</span>
              <span>DECOR</span><span className="dot">✦</span><span>OUTDOOR</span><span className="dot">✦</span>
              {/* Duplicate track for seamless infinite scroll */}
              <span>SOFAS</span><span className="dot">✦</span><span>BEDS</span><span className="dot">✦</span>
              <span>DINING</span><span className="dot">✦</span><span>CHAIRS</span><span className="dot">✦</span>
              <span>STORAGE</span><span className="dot">✦</span><span>LIGHTING</span><span className="dot">✦</span>
              <span>DECOR</span><span className="dot">✦</span><span>OUTDOOR</span><span className="dot">✦</span>
            </div>
          </div>

          {/* Sofas Collection */}
          <section className="fsec" id="sofas">
            <div className="fsec__hdr">
              <div>
                <span className="eyebrow">01 — Sofas</span>
                <h2 className="sec-title">Sink Into <em>Luxury</em></h2>
              </div>
              <span className="see-all" onClick={() => handleOpenExplorer('sofa')}>more... →</span>
            </div>
            <div className="pgrid pgrid-hero">
              <ProductCard 
                product={products.find(p => p.id === 's1')} 
                onAddCart={handleAddCart}
                onViewDetails={setSelectedProduct}
              />
              <ProductCard 
                product={products.find(p => p.id === 's2')} 
                onAddCart={handleAddCart}
                onViewDetails={setSelectedProduct}
                isWide={true}
              />
              <ProductCard 
                product={products.find(p => p.id === 's3')} 
                onAddCart={handleAddCart}
                onViewDetails={setSelectedProduct}
              />
              <ProductCard 
                product={products.find(p => p.id === 's4')} 
                onAddCart={handleAddCart}
                onViewDetails={setSelectedProduct}
              />
            </div>
          </section>

          {/* Beds Collection (Dark Mode Section) */}
          <section className="fsec fsec--dark" id="beds">
            <div className="fsec__hdr">
              <div>
                <span className="eyebrow">02 — Beds</span>
                <h2 className="sec-title">Dream <em>Better</em></h2>
              </div>
              <span className="see-all" onClick={() => handleOpenExplorer('bed')}>more... →</span>
            </div>
            <div className="pgrid pgrid-4">
              <ProductCard 
                product={products.find(p => p.id === 'b1')} 
                onAddCart={handleAddCart}
                onViewDetails={setSelectedProduct}
              />
              <ProductCard 
                product={products.find(p => p.id === 'b2')} 
                onAddCart={handleAddCart}
                onViewDetails={setSelectedProduct}
              />
              <ProductCard 
                product={products.find(p => p.id === 'b3')} 
                onAddCart={handleAddCart}
                onViewDetails={setSelectedProduct}
              />
              <ProductCard 
                product={products.find(p => p.id === 'b4')} 
                onAddCart={handleAddCart}
                onViewDetails={setSelectedProduct}
              />
            </div>
          </section>

          {/* Tables Collection */}
          <section className="fsec" id="tables">
            <div className="fsec__hdr">
              <div>
                <span className="eyebrow">03 — Tables</span>
                <h2 className="sec-title">Gather <em>Around</em></h2>
              </div>
              <span className="see-all" onClick={() => handleOpenExplorer('table')}>more... →</span>
            </div>
            <div className="pgrid pgrid-alt">
              <ProductCard 
                product={products.find(p => p.id === 't1')} 
                onAddCart={handleAddCart}
                onViewDetails={setSelectedProduct}
                isTall={true}
              />
              <div className="pstack">
                <ProductCard 
                  product={products.find(p => p.id === 't2')} 
                  onAddCart={handleAddCart}
                  onViewDetails={setSelectedProduct}
                />
                <ProductCard 
                  product={products.find(p => p.id === 't3')} 
                  onAddCart={handleAddCart}
                  onViewDetails={setSelectedProduct}
                />
              </div>
              <ProductCard 
                product={products.find(p => p.id === 't4')} 
                onAddCart={handleAddCart}
                onViewDetails={setSelectedProduct}
              />
            </div>
          </section>

          {/* Chairs & Storage Collections */}
          <section className="fsec fsec--dark" id="chairs">
            <div className="fsec__hdr">
              <div>
                <span className="eyebrow">04 — Chairs</span>
                <h2 className="sec-title">Sit In <em>Style</em></h2>
              </div>
              <span className="see-all" onClick={() => handleOpenExplorer('chair')}>more... →</span>
            </div>
            <div className="pgrid pgrid-4">
              <ProductCard 
                product={products.find(p => p.id === 'c1')} 
                onAddCart={handleAddCart}
                onViewDetails={setSelectedProduct}
              />
              <ProductCard 
                product={products.find(p => p.id === 'c2')} 
                onAddCart={handleAddCart}
                onViewDetails={setSelectedProduct}
              />
              <ProductCard 
                product={products.find(p => p.id === 'c3')} 
                onAddCart={handleAddCart}
                onViewDetails={setSelectedProduct}
              />
              <ProductCard 
                product={products.find(p => p.id === 'c4')} 
                onAddCart={handleAddCart}
                onViewDetails={setSelectedProduct}
              />
            </div>
          </section>

          <section className="fsec" id="storage">
            <div className="fsec__hdr">
              <div>
                <span className="eyebrow">05 — Storage</span>
                <h2 className="sec-title">Organised <em>Elegance</em></h2>
              </div>
              <span className="see-all" onClick={() => handleOpenExplorer('storage')}>more... →</span>
            </div>
            <div className="pgrid pgrid-4">
              <ProductCard 
                product={products.find(p => p.id === 'st1')} 
                onAddCart={handleAddCart}
                onViewDetails={setSelectedProduct}
              />
              <ProductCard 
                product={products.find(p => p.id === 'st2')} 
                onAddCart={handleAddCart}
                onViewDetails={setSelectedProduct}
              />
              <ProductCard 
                product={products.find(p => p.id === 'st3')} 
                onAddCart={handleAddCart}
                onViewDetails={setSelectedProduct}
              />
              <ProductCard 
                product={products.find(p => p.id === 'st4')} 
                onAddCart={handleAddCart}
                onViewDetails={setSelectedProduct}
              />
            </div>
          </section>

          {/* Aesthetic Decor Collection & Vibe Selection */}
          <section className="decorsec" id="decor">
            <div className="decorsec__hdr">
              <span className="eyebrow" style={{ display: 'block', textAlign: 'center', color: 'var(--green)' }}>06 — Design Curation</span>
              <h2 className="sec-title" style={{ textAlign: 'center' }}>Style by <em>Aesthetic</em></h2>
              <p className="decorsec__sub">Select a mood profile. Explore visual palettes and test them in our design canvas.</p>
            </div>

            <div className="dtabs">
              <button className={`dtab ${decorFilter === 'all' ? 'active' : ''}`} onClick={() => setDecorFilter('all')}>All Styles</button>
              <button className={`dtab ${decorFilter === 'minimal' ? 'active' : ''}`} onClick={() => setDecorFilter('minimal')}>Minimal</button>
              <button className={`dtab ${decorFilter === 'japandi' ? 'active' : ''}`} onClick={() => setDecorFilter('japandi')}>Japandi</button>
              <button className={`dtab ${decorFilter === 'boho' ? 'active' : ''}`} onClick={() => setDecorFilter('boho')}>Boho</button>
              <button className={`dtab ${decorFilter === 'industrial' ? 'active' : ''}`} onClick={() => setDecorFilter('industrial')}>Industrial</button>
              <button className={`dtab ${decorFilter === 'luxury' ? 'active' : ''}`} onClick={() => setDecorFilter('luxury')}>Luxury</button>
            </div>

            <div className="dgrid">
              {decorStyles
                .filter(style => decorFilter === 'all' || style.id === decorFilter || (decorFilter === 'minimal' && style.id === 'nordic'))
                .map(style => (
                  <div key={style.id} className="dcard reveal in">
                    <div className="dcard__vis" style={{ background: style.bg }}>
                      <div className="dcard__room">
                        <div className="r-sofa" style={{ background: style.color }}></div>
                        <div className="r-table" style={{ background: style.tableColor }}></div>
                        <div className="r-plant" style={{ background: style.plantColor }}></div>
                      </div>
                      {style.showStar && (
                        <span style={{ position: 'absolute', bottom: '12px', right: '16px', color: 'var(--gold)', fontSize: '1.4rem' }}>✦</span>
                      )}
                    </div>
                    <div className="dcard__info">
                      <span className="dcard__style" style={{ color: style.showStar ? 'var(--gold)' : 'var(--green)' }}>{style.tag}</span>
                      <h3 className="dcard__name">{style.name}</h3>
                      <p className="dcard__desc">{style.desc}</p>
                      <button 
                        className="dcard__btn" 
                        onClick={() => {
                          handleTabChange('designer');
                        }}
                      >
                        Try This Look →
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </section>

          {/* Social Proof Reviews */}
          <section className="testis" id="reviews">
            <div className="testis__hdr">
              <span className="eyebrow" style={{ textAlign: 'center', display: 'block' }}>— Customer Love</span>
              <h2 className="sec-title" style={{ textAlign: 'center', color: 'var(--bg)' }}>Real Homes, <em>Real Stories</em></h2>
            </div>
            <div className="testis__grid">
              <div className="testi">
                <div className="testi__stars">★★★★★</div>
                <p className="testi__txt">"ALDER transformed my entire apartment. The Velvet Haven sofa is literally everyone's first comment when they walk in. Chef's kiss."</p>
                <div className="testi__auth">
                  <div className="testi__av" style={{ background: '#2d4a38' }}>A</div>
                  <div>
                    <strong>Ananya M.</strong>
                    <span>Mumbai, India</span>
                  </div>
                </div>
              </div>
              <div className="testi">
                <div className="testi__stars">★★★★★</div>
                <p className="testi__txt">"The Room Designer is insane. I built my whole bedroom in 10 minutes and the quality matched exactly. Never shopping furniture any other way."</p>
                <div className="testi__auth">
                  <div className="testi__av" style={{ background: '#3a2c18' }}>R</div>
                  <div>
                    <strong>Rahul S.</strong>
                    <span>Bangalore</span>
                  </div>
                </div>
              </div>
              <div className="testi">
                <div className="testi__stars">★★★★★</div>
                <p className="testi__txt">"Finally a furniture brand that gets Gen Z aesthetics. The Japandi collection hits different and the quality is unreal for the price 🤌"</p>
                <div className="testi__auth">
                  <div className="testi__av" style={{ background: '#1a1a2e' }}>P</div>
                  <div>
                    <strong>Priya K.</strong>
                    <span>Delhi Showroom</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="footer">
            <div className="footer__top">
              <div className="footer__brand">
                <span className="footer__logo">ALDER</span>
                <p>Live in beautiful spaces.<br />Furniture designed for the way you actually live.</p>
                <div className="footer__social">
                  <a href="#" aria-label="Instagram">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="18" height="18">
                      <rect x="2" y="2" width="20" height="20" rx="5" />
                      <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  </a>
                  <a href="#" aria-label="Pinterest">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="18" height="18">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-13.58 3.29m15.7 7.9c-2.39-3.02-6.37-5.08-9.59-4.01" />
                    </svg>
                  </a>
                  <a href="#" aria-label="YouTube">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="18" height="18">
                      <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 12a29 29 0 00.46 5.58A2.78 2.78 0 003.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58z" />
                      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
                    </svg>
                  </a>
                </div>
              </div>
              <div className="footer__col">
                <h4>Shop</h4>
                <ul>
                  <li><a href="#sofas" onClick={(e) => { e.preventDefault(); const t=document.getElementById('sofas'); if(t) t.scrollIntoView({behavior:'smooth'}); }}>Sofas</a></li>
                  <li><a href="#beds" onClick={(e) => { e.preventDefault(); const t=document.getElementById('beds'); if(t) t.scrollIntoView({behavior:'smooth'}); }}>Beds</a></li>
                  <li><a href="#tables" onClick={(e) => { e.preventDefault(); const t=document.getElementById('tables'); if(t) t.scrollIntoView({behavior:'smooth'}); }}>Tables</a></li>
                  <li><a href="#chairs" onClick={(e) => { e.preventDefault(); const t=document.getElementById('chairs'); if(t) t.scrollIntoView({behavior:'smooth'}); }}>Chairs</a></li>
                  <li><a href="#storage" onClick={(e) => { e.preventDefault(); const t=document.getElementById('storage'); if(t) t.scrollIntoView({behavior:'smooth'}); }}>Storage</a></li>
                </ul>
              </div>
              <div className="footer__col">
                <h4>Discover</h4>
                <ul>
                  <li><a href="#decor" onClick={(e) => { e.preventDefault(); const t=document.getElementById('decor'); if(t) t.scrollIntoView({behavior:'smooth'}); }}>Style Guides</a></li>
                  <li><a href="#designer" onClick={(e) => { e.preventDefault(); handleTabChange('designer'); }}>Room Designer</a></li>
                  <li><a href="#">Lookbook</a></li>
                  <li><a href="#">Collabs</a></li>
                </ul>
              </div>
              <div className="footer__col">
                <h4>Help</h4>
                <ul>
                  <li><a href="#">Track Order</a></li>
                  <li><a href="#">Returns</a></li>
                  <li><a href="#">Size Guide</a></li>
                  <li><a href="#">Contact</a></li>
                </ul>
              </div>
              <div className="footer__nl">
                <h4>Stay in the loop</h4>
                <p>New drops, decor inspo, exclusive deals.</p>
                <div className="nl-form">
                  <input type="email" placeholder="your@email.com" />
                  <button type="button">→</button>
                </div>
              </div>
            </div>
            <div className="footer__bot">
              <p>© 2025 ALDER. All rights reserved. Made with 🖤 for beautiful spaces.</p>
              <div className="footer__bot-links"><a href="#">Privacy</a><a href="#">Terms</a><a href="#">Sitemap</a></div>
            </div>
          </footer>
        </>
      )}

      {/* TAB 2: INTERACTIVE ROOM DESIGNER PAGE */}
      {activeTab === 'designer' && (
        <RoomDesigner 
          inventory={designerInventory}
          onAddMultipleToCart={handleAddMultipleToCart}
        />
      )}

      {/* TAB 3: SHOWROOM STORES LIST */}
      {activeTab === 'stores' && (
        <StoreLocator stores={stores} />
      )}

      {/* TAB 4: CATEGORY EXPLORER PAGE */}
      {activeTab === 'explorer' && (
        <CategoryExplorer 
          category={explorerCategory}
          products={products}
          onBack={() => handleTabChange('shop')}
          onAddCart={handleAddCart}
          onViewDetails={setSelectedProduct}
          stores={stores}
        />
      )}

      {/* SLIDING CART DRAWER */}
      <CartSidebar 
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cart}
        onRemoveItem={handleRemoveCartItem}
        stores={stores}
      />

      {/* INTERACTIVE SEARCH OVERLAY */}
      <div className={`srch ${searchOpen ? 'open' : ''}`}>
        <button className="srch__x" onClick={() => setSearchOpen(false)}>✕</button>
        <div className="srch__inner">
          <span className="srch__lbl">What are you looking for?</span>
          <input 
            className="srch__input" 
            placeholder="sofas, beds, chairs..." 
            autoComplete="off"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <div className="srch__tags">
            <span onClick={() => handleTagClick('Velvet Haven')}>Velvet Haven</span>
            <span onClick={() => handleTagClick('Arc Cloud')}>Arc Cloud</span>
            <span onClick={() => handleTagClick('Arch Platform')}>Arch Platform</span>
            <span onClick={() => handleTagClick('Onyx Dining')}>Onyx Dining</span>
          </div>

          {searchQuery && (
            <div style={{ marginTop: '30px', maxHeight: '200px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {searchResults.length === 0 ? (
                <p style={{ color: 'var(--grey)', fontSize: '.9rem' }}>No products found matching "{searchQuery}"</p>
              ) : (
                searchResults.map(prod => (
                  <div 
                    key={prod.id} 
                    className="d-item"
                    onClick={() => handleSearchSubmit(prod)}
                    style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border)' }}
                  >
                    <div className="d-item__ico">{prod.icon}</div>
                    <div className="d-item__info" style={{ textAlign: 'left' }}>
                      <span className="d-item__name">{prod.name}</span>
                      <span className="d-item__price">₹{prod.price.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>

      {/* DETAIL DRAWER / POPUP MODAL */}
      {selectedProduct && (
        <ProductModal 
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddCart={handleAddCart}
          stores={stores}
        />
      )}
    </div>
  );
}
