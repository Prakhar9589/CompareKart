import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';

import { PRODUCTS } from '../data/products';
import { WishlistContext } from '../context/WishlistContext';

const HOT_DEALS = [
  { icon: "📱", name: "Redmi Note 13", sub: "6GB RAM | 128GB Storage", amzPrice: 15999, amzOrig: 19999, flipPrice: 15499, flipOrig: 19999 },
  { icon: "💻", name: "HP Victus Gaming Laptop", sub: "Intel i5 | 16GB | 512GB SSD", amzPrice: 54990, amzOrig: 75000, flipPrice: 52999, flipOrig: 75000 },
  { icon: "🎧", name: "Sony WH-1000XM5", sub: "Noise Cancelling | 30hr Battery", amzPrice: 24990, amzOrig: 34990, flipPrice: 26490, flipOrig: 34990 },
  { icon: "👟", name: "Adidas Ultraboost 22", sub: "Men's Running Shoes", amzPrice: 8999, amzOrig: 15000, flipPrice: 9499, flipOrig: 15000 },
  { icon: "💨", name: "Philips Air Purifier", sub: "AC1215/20 | HEPA Filter", amzPrice: 7999, amzOrig: 12000, flipPrice: 8499, flipOrig: 12000 },
  { icon: "📖", name: "Kindle Paperwhite 8GB", sub: "2023 | Adjustable Warm Light", amzPrice: 11999, amzOrig: 16000, flipPrice: 13999, flipOrig: 16000 },
];

const FESTIVALS = [
  { name: "Makar Sankranti", date: "Jan 14, 2026", emoji: "🪁", count: "120+ Kite & Til products" },
  { name: "Holi", date: "Mar 13, 2026", emoji: "🎨", count: "200+ Color & Pichkari deals" },
  { name: "Ramadan / Eid", date: "Mar–Apr 2026", emoji: "🌙", count: "150+ Ethnic & Food deals" },
  { name: "Raksha Bandhan", date: "Aug 9, 2026", emoji: "🪢", count: "300+ Gift combos" },
  { name: "Navratri / Durga Puja", date: "Sep–Oct 2026", emoji: "🪔", count: "180+ Fashion deals" },
  { name: "Dussehra", date: "Oct 2, 2026", emoji: "🏹", count: "100+ Special offers" },
  { name: "Diwali", date: "Oct 20, 2026", emoji: "✨", count: "1000+ Diwali deals" },
  { name: "Christmas & New Year", date: "Dec 25–31, 2026", emoji: "🎄", count: "500+ Gift ideas" },
];

const SEASONAL = [
  { icon: "☀️", name: "Summer Essentials", desc: "Fans, coolers, sunscreen & more" },
  { icon: "🌧️", name: "Monsoon Must-Haves", desc: "Raincoats, umbrellas, waterproof gear" },
  { icon: "🍂", name: "Autumn Comfort", desc: "Sweaters, hot beverages, cozy home" },
  { icon: "❄️", name: "Winter Warmers", desc: "Heaters, thermals & skin care" },
  { icon: "🌸", name: "Spring Refresh", desc: "Garden tools, spring fashion & more" },
  { icon: "🏖️", name: "Vacation Ready", desc: "Travel bags, sunblock, adventure gear" }
];

const CATEGORIES = [
  { icon: "🍽️", name: "Kitchen Essentials", desc: "Cookers, blenders & appliances" },
  { icon: "🏠", name: "Home Decor & Essentials", desc: "Furniture, lights & storage" },
  { icon: "📱", name: "Electronics & Gadgets", desc: "Phones, laptops & accessories" },
  { icon: "👗", name: "Fashion & Apparel", desc: "Clothing, footwear & watches" },
  { icon: "📚", name: "Study Essentials", desc: "Books, stationery & e-readers" },
  { icon: "💪", name: "Sports & Fitness", desc: "Gym gear, yoga mats & more" },
  { icon: "🧴", name: "Beauty & Personal Care", desc: "Skincare, grooming essentials" },
  { icon: "🐾", name: "Pet Supplies", desc: "Food, toys & pet accessories" },
];

const FAQS = [
  {
    q: "Is CompareKart a real functioning product?",
    a: "CompareKart is currently a demonstration web application built to showcase full-stack MERN development. The products, prices, and stats shown are static examples and do not reflect real-time live data from actual e-commerce platforms."
  },
  {
    q: "Can I actually buy products through this app?",
    a: "No, this is a portfolio project. Any 'Buy Now' buttons are just mock-ups. They might redirect you to search results on Amazon or Flipkart for demonstration, but you cannot make any real purchases or transactions directly through CompareKart."
  },
  {
    q: "Are the prices and discounts real?",
    a: "The prices, 'Hot Deals', and discounts displayed are completely simulated for UI demonstration purposes. They are meant to show how the application would look if it were connected to a real live price-tracking API."
  },
  {
    q: "What technologies were used to build this?",
    a: "This project is built using the MERN stack (MongoDB, Express.js, React, and Node.js). It features a modern, responsive UI built with custom CSS and React Router for smooth navigation."
  },
  {
    q: "Does the user account system work?",
    a: "Yes! Even though the products are dummy data, the authentication system is functional. You can create an account, log in, and save items to your wishlist, which is securely stored in a real MongoDB database backend."
  },
];

const Main = () => {
  const navigate = useNavigate();
  const [currentBudget, setCurrentBudget] = useState(999999);
  const [currentCategory, setCurrentCategory] = useState('all');
  const [currentSearch, setCurrentSearch] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [openFAQ, setOpenFAQ] = useState(null);
  const [theme, setTheme] = useState('dark');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showAllProducts, setShowAllProducts] = useState(false);
  const [showAllSearch, setShowAllSearch] = useState(false);

  const { wishlist, toggleWishlist } = useContext(WishlistContext);

  const handleCategoryClick = (category) => {
    setCurrentCategory(category);
    setCurrentSearch('');
    setSearchInput('');
    setShowAllProducts(false);
  };

  // Set theme on body attribute so css variables apply
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const handleSearch = () => {
    setCurrentSearch(searchInput.toLowerCase());
    setShowAllProducts(false);
    setShowAllSearch(false);
    setTimeout(() => {
      document.getElementById('browse')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 150);
  };

  const handleQuickSearch = (term) => {
    // Extract a main keyword, e.g., "Summer Essentials" -> "summer", "Diwali Delights" -> "diwali"
    const keyword = term.split(' ')[0].toLowerCase();
    setSearchInput(term);
    setCurrentSearch(keyword);
    setCurrentCategory('all');
    setCurrentBudget(999999);
    setShowAllProducts(false);
    setShowAllSearch(false);
    setTimeout(() => {
      document.getElementById('browse')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 150);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSearch();
  };

  const filteredProducts = PRODUCTS.filter(p => {
    const bestPrice = Math.min(p.amazonPrice, p.flipkartPrice);
    const matchBudget = bestPrice <= currentBudget;
    const matchCat = currentCategory === 'all' || p.category === currentCategory;

    // Synonyms mapping based on icons or categories
    let keywords = '';
    if (p.icon === '📱') keywords += 'mobile mobiles smartphone phone cellphone ';
    if (p.icon === '💻') keywords += 'laptop pc computer macbook ';
    if (p.icon === '👟') keywords += 'shoes sneakers footwear kicks ';
    if (p.icon === '🎧') keywords += 'headphones earphones buds audio ';

    // Map seasonal terms to product categories or tags
    if (p.tag === 'Cooling' || p.category === 'electronics') keywords += ' summer cooling essentials';
    if (p.tag === 'Winter' || p.tag === 'Comfort') keywords += ' winter warmers cold autumn monsoon must-haves';
    if (p.category === 'fashion') keywords += ' spring refresh vacation clothes';
    if (p.category === 'sports' || p.tag === 'Travel') keywords += ' vacation ready outdoor';
    if (p.category === 'pet') keywords += ' pet animal dog cat';

    const searchTerm = currentSearch.toLowerCase().trim();
    const searchWords = searchTerm.split(/\s+/).filter(Boolean);
    
    // Match if any word from the search term matches product attributes (more robust search)
    const matchSearch = !searchTerm || searchWords.some(word => 
      p.name.toLowerCase().includes(word) ||
      p.category.toLowerCase().includes(word) ||
      p.tag.toLowerCase().includes(word) ||
      keywords.includes(word)
    );

    return matchBudget && matchCat && matchSearch;
  });

  const isFilterActive = currentSearch !== '' || currentCategory !== 'all' || currentBudget !== 999999;
  const displayedProducts = showAllProducts ? PRODUCTS : PRODUCTS.slice(0, 8);
  const searchResults = showAllSearch ? filteredProducts : filteredProducts.slice(0, 8);

  return (
    <div className="main-page">
      {/* ─── Navbar ─────────────────────────────────── */}
      <nav className="navbar">
        <div className="main-container nav-inner">
          <a href="#" className="main-logo">Compare<span>Kart</span></a>
          <div className="nav-links">
            <a href="#browse">Browse</a>
            <a href="#products">Top Picks</a>
            <a href="#hot-deals">Hot Deals</a>
            <a href="#festivals">Festivals</a>
            <a href="#faq">FAQ</a>
            <button onClick={() => navigate('/dashboard')} className="text-muted hover:text-white transition bg-transparent border-none cursor-pointer text-[0.875rem] font-medium">Dashboard</button>
          </div>
          <div className="nav-right">
            <button className="theme-toggle" onClick={toggleTheme} title="Toggle theme" aria-label="Toggle theme"></button>
            <button className="icon-btn" onClick={() => navigate('/wishlist')} title="Wishlist" aria-label="Wishlist">❤️</button>
            <button className="icon-btn" onClick={() => navigate('/login')} title="Login / Signup" aria-label="Login / Signup">👤</button>
          </div>
        </div>
      </nav>

      {/* ─── Hero ───────────────────────────────────── */}
      <section className="hero">
        <div className="hero-glow"></div>
        <div className="main-container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="hero-eyebrow fade-in-up"><span className="live-dot"></span>Live Price Updates</div>
          <h1 className="hero-title fade-in-up delay-1">
            Compare Prices,<br /><span className="grad">Save More</span> Every Time
          </h1>
          <p className="hero-sub fade-in-up delay-2">
            Search across Amazon, Flipkart & more to find the best deals instantly — no more tab switching!
          </p>
          <div className="search-wrap fade-in-up delay-3">
            <input
              type="text"
              placeholder="Search for mobiles, shoes, books, appliances…"
              autoComplete="off"
              value={searchInput}
              onChange={(e) => {
                setSearchInput(e.target.value);
                setCurrentSearch(e.target.value); // Live search
              }}
              onKeyDown={handleKeyDown}
            />
            <button className="search-btn" onClick={handleSearch}>🔍 Search</button>
          </div>
          <p style={{ color: 'var(--muted)', fontSize: '0.78rem' }} className="fade-in-up delay-4">
            Popular: iPhone 15, Nike Air Max, JBL Speaker, Instant Pot, Sony WH-1000XM5
          </p>
        </div>
      </section>

      {/* ─── Filter Bar ─────────────────────────────── */}
      <div className="filter-bar" id="browse">
        <div className="main-container filter-inner">
          <span className="filter-label">Budget:</span>
          <div className="filter-chips">
            <button className={`chip ${currentBudget === 999999 ? 'active' : ''}`} onClick={() => setCurrentBudget(999999)}>All</button>
            <button className={`chip ${currentBudget === 499 ? 'active' : ''}`} onClick={() => setCurrentBudget(499)}>Under ₹499</button>
            <button className={`chip ${currentBudget === 999 ? 'active' : ''}`} onClick={() => setCurrentBudget(999)}>Under ₹999</button>
            <button className={`chip ${currentBudget === 1999 ? 'active' : ''}`} onClick={() => setCurrentBudget(1999)}>Under ₹1,999</button>
            <button className={`chip ${currentBudget === 4999 ? 'active' : ''}`} onClick={() => setCurrentBudget(4999)}>Under ₹4,999</button>
            <button className={`chip ${currentBudget === 9999 ? 'active' : ''}`} onClick={() => setCurrentBudget(9999)}>Under ₹9,999</button>
            <button className={`chip ${currentBudget === 24999 ? 'active' : ''}`} onClick={() => setCurrentBudget(24999)}>Under ₹24,999</button>
          </div>
          <div className="category-tabs">
            <button className={`cat-tab ${currentCategory === 'all' ? 'active' : ''}`} onClick={() => handleCategoryClick('all')}>All</button>
            <button className={`cat-tab ${currentCategory === 'electronics' ? 'active' : ''}`} onClick={() => handleCategoryClick('electronics')}>Electronics</button>
            <button className={`cat-tab ${currentCategory === 'fashion' ? 'active' : ''}`} onClick={() => handleCategoryClick('fashion')}>Fashion</button>
            <button className={`cat-tab ${currentCategory === 'kitchen' ? 'active' : ''}`} onClick={() => handleCategoryClick('kitchen')}>Kitchen</button>
            <button className={`cat-tab ${currentCategory === 'home' ? 'active' : ''}`} onClick={() => handleCategoryClick('home')}>Home</button>
            <button className={`cat-tab ${currentCategory === 'study' ? 'active' : ''}`} onClick={() => handleCategoryClick('study')}>Study</button>
          </div>
        </div>
      </div>

      {/* ─── Search Results Section (DYNAMIC) ──────────── */}
      {isFilterActive && (
        <section className="section" id="search-results" style={{ paddingBottom: 0 }}>
          <div className="main-container">
            <div className="badge" style={{ marginBottom: '12px' }}>
              {searchInput ? `🎯 Search Results for "${searchInput}"` : `🏷 ${currentCategory.charAt(0).toUpperCase() + currentCategory.slice(1)} Deals`}
            </div>
            <h2 className="section-title">
              {searchInput ? `Search Results` : `Filtered Products`}
            </h2>
            <p className="section-sub">
              Showing products matching your criteria
            </p>
            <div className="products-grid">
              {filteredProducts.length === 0 ? (
                <div className="no-results">
                  <span className="emoji">🔍</span>
                  <strong style={{ fontSize: '1.1rem' }}>No products found</strong>
                  <p style={{ marginTop: '8px', fontSize: '0.88rem' }}>Try adjusting your filters or search term</p>
                </div>
              ) : (
                searchResults.map(p => {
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
                          title="Add to Wishlist"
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
                        <button className="product-cta" onClick={() => setSelectedProduct(p)}>🛒 View Best Deal</button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
            {filteredProducts.length > 8 && (
              <div style={{ textAlign: 'center', marginTop: '40px' }}>
                <button
                  onClick={() => setShowAllSearch(!showAllSearch)}
                  className="product-cta"
                  style={{ padding: '12px 32px', width: 'auto', display: 'inline-block' }}
                >
                  {showAllSearch ? 'View Less' : 'View All Results'}
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ─── Top Picks Across Platforms (STATIC) ────────── */}
      <section className="section" id="products">
        <div className="main-container">
          <div className="badge" style={{ marginBottom: '12px' }}>📦 All Products</div>
          <h2 className="section-title">Top Picks Across Platforms</h2>
          <p className="section-sub">Real-time comparison of bestselling products from Amazon & Flipkart</p>
          <div className="products-grid">
            {displayedProducts.map(p => {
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
                      title="Add to Wishlist"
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
                    <button className="product-cta" onClick={() => setSelectedProduct(p)}>🛒 View Best Deal</button>
                  </div>
                </div>
              );
            })}
          </div>
          {PRODUCTS.length > 8 && (
            <div style={{ textAlign: 'center', marginTop: '40px' }}>
              <button
                onClick={() => setShowAllProducts(!showAllProducts)}
                className="product-cta"
                style={{ padding: '12px 32px', width: 'auto', display: 'inline-block' }}
              >
                {showAllProducts ? 'View Less' : 'View All Products'}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ─── Hot Deals ──────────────────────────────── */}
      <section className="hot-deals" id="hot-deals">
        <div className="main-container">
          <div className="badge hot" style={{ marginBottom: '12px' }}>🔥 Hot Deals</div>
          <h2 className="section-title">Best Price Comparisons Right Now</h2>
          <p className="section-sub">The biggest price gaps between platforms — updated daily</p>
          <div className="deals-grid">
            {HOT_DEALS.map((d, i) => {
              const amzWins = d.amzPrice < d.flipPrice;
              const amzSave = d.amzOrig - d.amzPrice;
              const flipSave = d.flipOrig - d.flipPrice;
              return (
                <div className="deal-card" key={i}>
                  <div className="deal-header">
                    <span className="deal-icon">{d.icon}</span>
                    <div>
                      <div className="deal-name">{d.name}</div>
                      <div className="deal-sub">{d.sub}</div>
                    </div>
                    <button
                      className={`wishlist-btn ${wishlist.includes(`hotdeal-${i}`) ? 'active' : ''}`}
                      title="Add to Wishlist"
                      onClick={(e) => { e.stopPropagation(); toggleWishlist(`hotdeal-${i}`); }}
                      style={{ position: 'absolute', right: '16px', top: '16px' }}
                    >
                      {wishlist.includes(`hotdeal-${i}`) ? '❤️' : '🤍'}
                    </button>
                  </div>
                  <div className="deal-compare">
                    <div className="deal-platform-row" style={{ border: `1px solid ${amzWins ? 'rgba(74,222,128,0.3)' : 'var(--border)'}` }}>
                      <span className="deal-platform-name" style={{ color: 'var(--amz)' }}>Amazon {amzWins ? '🏆' : ''}</span>
                      {amzWins && <span className="winner-tag">Best Price</span>}
                      <div className="deal-price-col">
                        <div className="deal-price">₹{d.amzPrice.toLocaleString('en-IN')}</div>
                        <div className="deal-orig">₹{d.amzOrig.toLocaleString('en-IN')}</div>
                        <div className="deal-save">Save ₹{amzSave.toLocaleString('en-IN')}</div>
                      </div>
                    </div>
                    <div className="deal-platform-row" style={{ border: `1px solid ${!amzWins ? 'rgba(74,222,128,0.3)' : 'var(--border)'}` }}>
                      <span className="deal-platform-name" style={{ color: 'var(--flip)' }}>Flipkart {!amzWins ? '🏆' : ''}</span>
                      {!amzWins && <span className="winner-tag">Best Price</span>}
                      <div className="deal-price-col">
                        <div className="deal-price">₹{d.flipPrice.toLocaleString('en-IN')}</div>
                        <div className="deal-orig">₹{d.flipOrig.toLocaleString('en-IN')}</div>
                        <div className="deal-save">Save ₹{flipSave.toLocaleString('en-IN')}</div>
                      </div>
                    </div>
                  </div>
                  <button className="product-cta" style={{ marginTop: '16px', width: '100%' }} onClick={() => setSelectedProduct({
                    id: `hotdeal-${i}`,
                    name: d.name,
                    icon: d.icon,
                    category: d.sub,
                    mrp: Math.max(d.amzOrig, d.flipOrig),
                    amazonPrice: d.amzPrice,
                    flipkartPrice: d.flipPrice
                  })}>🛒 View Best Deal</button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Seasonal Essentials ──────────────────────── */}
      <section className="section">
        <div className="main-container">
          <div className="badge" style={{ marginBottom: '12px' }}>🌤 Seasonal Essentials</div>
          <h2 className="section-title">Shop by Season</h2>
          <p className="section-sub">Curated picks for every season of the year</p>
          <div className="seasonal-grid">
            {SEASONAL.map((s, i) => (
              <div className="seasonal-card" key={i} onClick={() => handleQuickSearch(s.name)}>
                <span className="seasonal-icon">{s.icon}</span>
                <div className="seasonal-info">
                  <strong>{s.name}</strong>
                  <span>{s.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Festival Section ────────────────────────── */}
      <section className="festival-section" id="festivals" style={{ background: 'var(--bg2)' }}>
        <div className="main-container">
          <div className="badge" style={{ marginBottom: '12px' }}>🎊 Festival Essentials</div>
          <h2 className="section-title">Festival Shopping Guide</h2>
          <p className="section-sub">Find the best deals for every celebration — arranged by the Indian festival calendar</p>
          <div className="festival-scroll">
            {FESTIVALS.map((f, i) => (
              <div className="festival-card" key={i} onClick={() => handleQuickSearch(f.name)}>
                <div className="festival-emoji">{f.emoji}</div>
                <div className="festival-name">{f.name}</div>
                <div className="festival-date">📅 {f.date}</div>
                <div className="festival-count">{f.count}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Category Sections ───────────────────────── */}
      <section className="section">
        <div className="main-container">
          <div className="badge" style={{ marginBottom: '12px' }}>🏷 Shop by Category</div>
          <h2 className="section-title">Browse Essentials</h2>
          <p className="section-sub">Every category, compared across platforms</p>
          <div className="seasonal-grid">
            {CATEGORIES.map((c, i) => (
              <div className="seasonal-card" key={i} onClick={() => handleQuickSearch(c.name)}>
                <span className="seasonal-icon">{c.icon}</span>
                <div className="seasonal-info">
                  <strong>{c.name}</strong>
                  <span>{c.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ────────────────────────────────────── */}
      <section className="faq-section" id="faq">
        <div className="main-container">
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <div className="badge" style={{ marginBottom: '12px' }}>❓ FAQ</div>
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-sub">Everything you need to know about CompareKart</p>
          </div>
          <div className="faq-list">
            {FAQS.map((f, i) => (
              <div className={`faq-item ${openFAQ === i ? 'open' : ''}`} key={i}>
                <div className="faq-q" onClick={() => setOpenFAQ(openFAQ === i ? null : i)}>
                  <span>{f.q}</span>
                  <span className="faq-icon">+</span>
                </div>
                <div className="faq-a">{f.a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Footer ─────────────────────────────────── */}
      <footer className="main-footer">
        <div className="main-container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="main-logo">Compare<span>Kart</span></div>
              <p>India's smartest price comparison platform. We help you find the best deals across e-commerce platforms so every rupee counts.</p>
            </div>
            <div className="footer-col">
              <h4>Explore</h4>
              <ul>
                <li><a href="#hot-deals">Hot Deals</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); alert('Price Alerts feature coming soon!'); }}>Price Alerts</a></li>
                <li><a href="#products">Trending Products</a></li>
                <li><a href="#festivals">Deal Calendar</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Categories</h4>
              <ul>
                <li><a href="#browse" onClick={() => handleCategoryClick('electronics')}>Electronics</a></li>
                <li><a href="#browse" onClick={() => handleCategoryClick('fashion')}>Fashion</a></li>
                <li><a href="#browse" onClick={() => handleCategoryClick('kitchen')}>Kitchen & Home</a></li>
                <li><a href="#browse" onClick={() => handleCategoryClick('study')}>Books & Study</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Company</h4>
              <ul>
                <li><a href="#faq">About Us</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); alert('Privacy Policy coming soon!'); }}>Privacy Policy</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); alert('Terms of Service coming soon!'); }}>Terms of Service</a></li>
                <li><a href="#faq">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <div className="footer-copy">© 2026 CompareKart. All rights reserved. Made with ❤️ in India.</div>
            <div className="disclaimer">
              ⚠️ <strong>Disclaimer:</strong> CompareKart is an independent price comparison service. We are not affiliated with Amazon, Flipkart, or any other e-commerce platform. Prices shown are indicative and may vary. Always verify prices on the respective platforms before purchasing. CompareKart may earn affiliate commissions on qualifying purchases.
            </div>
          </div>
        </div>
      </footer>

      {/* ─── Product Modal ──────────────────────────── */}
      {selectedProduct && (
        <div className="modal-overlay fade-in" onClick={() => setSelectedProduct(null)}>
          <div className="modal-content fade-in-up" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedProduct(null)}>✕</button>
            <div className="modal-body">
              <div className="modal-img-large">{selectedProduct.icon}</div>
              <div className="modal-info">
                <span className="modal-cat">{selectedProduct.category}</span>
                <h3 className="modal-title">{selectedProduct.name}</h3>
                <div className="modal-mrp">
                  MRP: <span style={{ textDecoration: 'line-through' }}>₹{selectedProduct.mrp.toLocaleString('en-IN')}</span>
                </div>

                <div className="modal-platforms">
                  <div className={`platform-card ${selectedProduct.amazonPrice <= selectedProduct.flipkartPrice ? 'winner' : ''}`}>
                    <div className="platform-header">
                      <span className="platform-name amz">Amazon</span>
                      {selectedProduct.amazonPrice <= selectedProduct.flipkartPrice && <span className="platform-badge">🏆 Best</span>}
                    </div>
                    <div className="platform-price">₹{selectedProduct.amazonPrice.toLocaleString('en-IN')}</div>
                    <a href={`https://www.amazon.in/s?k=${encodeURIComponent(selectedProduct.name)}`} target="_blank" rel="noreferrer" className="buy-btn amz-btn">Buy Now</a>
                  </div>

                  <div className={`platform-card ${selectedProduct.flipkartPrice <= selectedProduct.amazonPrice ? 'winner' : ''}`}>
                    <div className="platform-header">
                      <span className="platform-name flip">Flipkart</span>
                      {selectedProduct.flipkartPrice <= selectedProduct.amazonPrice && <span className="platform-badge">🏆 Best</span>}
                    </div>
                    <div className="platform-price">₹{selectedProduct.flipkartPrice.toLocaleString('en-IN')}</div>
                    <a href={`https://www.flipkart.com/search?q=${encodeURIComponent(selectedProduct.name)}`} target="_blank" rel="noreferrer" className="buy-btn flip-btn">Buy Now</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Main;
