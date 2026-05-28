import React, { useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { WishlistContext } from '../context/WishlistContext';
import { PRODUCTS } from '../data/products';

const Wishlist = () => {
  const navigate = useNavigate();
  const { wishlist, toggleWishlist } = useContext(WishlistContext);

  // Set theme on body attribute so css variables apply
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark');
  }, []);

  // Mock HOT_DEALS for wishlist rendering (if they exist in wishlist)
  const HOT_DEALS_MOCK = [
    { icon: "📱", name: "Redmi Note 13", sub: "6GB RAM | 128GB Storage", amzPrice: 15999, amzOrig: 19999, flipPrice: 15499, flipOrig: 19999 },
    { icon: "💻", name: "HP Victus Gaming Laptop", sub: "Intel i5 | 16GB | 512GB SSD", amzPrice: 54990, amzOrig: 75000, flipPrice: 52999, flipOrig: 75000 },
    { icon: "🎧", name: "Sony WH-1000XM5", sub: "Noise Cancelling | 30hr Battery", amzPrice: 24990, amzOrig: 34990, flipPrice: 26490, flipOrig: 34990 },
    { icon: "👟", name: "Adidas Ultraboost 22", sub: "Men's Running Shoes", amzPrice: 8999, amzOrig: 15000, flipPrice: 9499, flipOrig: 15000 },
    { icon: "💨", name: "Philips Air Purifier", sub: "AC1215/20 | HEPA Filter", amzPrice: 7999, amzOrig: 12000, flipPrice: 8499, flipOrig: 12000 },
    { icon: "📖", name: "Kindle Paperwhite 8GB", sub: "2023 | Adjustable Warm Light", amzPrice: 11999, amzOrig: 16000, flipPrice: 13999, flipOrig: 16000 },
  ];

  const savedProducts = wishlist.map(id => {
    if (typeof id === 'string' && id.startsWith('hotdeal-')) {
      const idx = parseInt(id.split('-')[1]);
      const deal = HOT_DEALS_MOCK[idx];
      if (deal) {
        return {
          id: id,
          icon: deal.icon,
          category: deal.sub,
          name: deal.name,
          amazonPrice: deal.amzPrice,
          flipkartPrice: deal.flipPrice,
          mrp: Math.max(deal.amzOrig, deal.flipOrig)
        };
      }
    }
    return PRODUCTS.find(p => p.id === id);
  }).filter(Boolean);

  return (
    <div className="main-page">
      <nav className="navbar">
        <div className="main-container nav-inner">
          <div className="main-logo" onClick={() => navigate('/main')} style={{ cursor: 'pointer' }}>
            Compare<span>Kart</span>
          </div>
          <div className="nav-right">
            <button className="icon-btn" onClick={() => navigate('/main')} title="Home" aria-label="Home">🏠</button>
            <button className="icon-btn" onClick={() => navigate('/wishlist')} title="Wishlist" aria-label="Wishlist">❤️</button>
            <button className="icon-btn" onClick={() => navigate('/login')} title="Login / Signup" aria-label="Login / Signup">👤</button>
          </div>
        </div>
      </nav>

      <section className="section" style={{ minHeight: '80vh' }}>
        <div className="main-container">
          <div className="badge" style={{ marginBottom: '12px' }}>❤️ Your Wishlist</div>
          <h2 className="section-title">Saved Items</h2>
          <p className="section-sub">Products you've saved to compare or buy later.</p>
          
          <div className="products-grid">
            {savedProducts.length === 0 ? (
              <div className="no-results" style={{ gridColumn: '1 / -1', padding: '100px 20px' }}>
                <span className="emoji" style={{ fontSize: '4rem', display: 'block', marginBottom: '20px' }}>🤍</span>
                <strong style={{ fontSize: '1.4rem' }}>Your wishlist is empty</strong>
                <p style={{ marginTop: '12px', fontSize: '1rem', color: 'var(--muted)' }}>
                  Explore products and click the heart icon to save them here!
                </p>
                <button 
                  className="search-btn" 
                  style={{ marginTop: '24px' }}
                  onClick={() => navigate('/main')}
                >
                  Explore Products
                </button>
              </div>
            ) : (
              savedProducts.map(p => {
                const amzBest = p.amazonPrice < p.flipkartPrice;
                const bestPrice = Math.min(p.amazonPrice, p.flipkartPrice);
                const discount = Math.round((1 - bestPrice / p.mrp) * 100);
                
                return (
                  <div className="product-card" key={p.id}>
                    <div className="product-img-wrap">
                      <span>{p.icon}</span>
                      {discount > 0 && <span className="discount-badge">-{discount}%</span>}
                      <button 
                        className={`wishlist-btn ${wishlist.includes(p.id) ? 'active' : ''}`}
                        title="Remove from Wishlist"
                        onClick={(e) => { e.stopPropagation(); toggleWishlist(p.id); }}
                      >
                        {wishlist.includes(p.id) ? '❤️' : '🤍'}
                      </button>
                    </div>
                    <div className="product-body">
                      <div className="product-category">{p.category}</div>
                      <div className="product-name">{p.name}</div>
                      <div className="product-prices">
                        <div className="price-row">
                          <span className="price-platform amz">Amazon</span>
                          <div>
                            <span className="price-val">₹{p.amazonPrice.toLocaleString('en-IN')}</span>
                            {amzBest && <span className="price-best"> ✓ Best</span>}
                          </div>
                        </div>
                        <div className="price-row">
                          <span className="price-platform flip">Flipkart</span>
                          <div>
                            <span className="price-val">₹{p.flipkartPrice.toLocaleString('en-IN')}</span>
                            {!amzBest && <span className="price-best"> ✓ Best</span>}
                          </div>
                        </div>
                      </div>
                      <button className="product-cta" onClick={() => window.open(amzBest ? `https://www.amazon.in/s?k=${encodeURIComponent(p.name)}` : `https://www.flipkart.com/search?q=${encodeURIComponent(p.name)}`, '_blank')}>🛒 Buy Best Deal</button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </section>
      
      <footer className="main-footer">
        <div className="main-container">
          <div className="footer-bottom" style={{ borderTop: 'none', paddingTop: 0 }}>
            <div className="footer-copy">© 2026 CompareKart. All rights reserved.</div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Wishlist;
