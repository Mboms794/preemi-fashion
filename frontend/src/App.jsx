import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  Sparkles,
  Clock,
  ChevronLeft,
  ChevronRight,
  Check,
} from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";
import "./App.css";

const WHATSAPP_NUMBER = "2348050829109";

const slides = [
  {
    image: "/images/products/look-1.jpeg",
    eyebrow: "THE PREEMI COLLECTION",
    title: "Style that speaks.",
    subtitle: "Make every entrance unforgettable.",
    button: "Explore Collection",
  },
  {
    image: "/images/products/look-2.jpeg",
    eyebrow: "REFINED EVERYDAY STYLE",
    title: "Confidence in every detail.",
    subtitle: "Discover a new expression of modern menswear.",
    button: "Shop the Collection",
  },
  {
    image: "/images/products/look-3.jpeg",
    eyebrow: "TIMELESS. DISTINCTIVE. YOU.",
    title: "Wear your identity.",
    subtitle: "Classic inspiration. Contemporary character.",
    button: "Discover PREEMI",
  },
  {
    image: "/images/products/look-4.jpeg",
    eyebrow: "THE ART OF DRESSING WELL",
    title: "Make a lasting impression.",
    subtitle: "Exceptional looks for memorable moments.",
    button: "View Collection",
  },
  {
    image: "/images/products/look-5.jpeg",
    eyebrow: "PREEMI MENSWEAR",
    title: "Dress with confidence.",
    subtitle: "Your style. Your statement. Your moment.",
    button: "Find Your Style",
  },
];

const products = [
  {
    id: 1,
    name: "The Signature Look",
    category: "Groom Wears",
    image: "/images/products/look-1.jpeg",
    price: 35000,
    description: "A refined look for occasions that matter.",
  },
  {
    id: 2,
    name: "The Everyday Edit",
    category: "Casual Wears",
    image: "/images/products/look-2.jpeg",
    price: 35000,
    description: "Relaxed styling with a confident finish.",
  },
  {
    id: 3,
    name: "The Vintage Statement",
    category: "Vintage Wears",
    image: "/images/products/look-3.jpeg",
    price: 35000,
    description: "A timeless look with individual character.",
  },
  {
    id: 4,
    name: "The Occasion Edit",
    category: "Groom Wears",
    image: "/images/products/look-4.jpeg",
    price: 35000,
    description: "Distinctive style for special occasions.",
  },
  {
    id: 5,
    name: "The Modern Classic",
    category: "Casual Wears",
    image: "/images/products/look-5.jpeg",
    price: 35000,
    description: "Modern menswear with effortless appeal.",
  },
];

const categories = [
  "All Collections",
  "Groom Wears",
  "Casual Wears",
  "Vintage Wears",
];

const formatPrice = (amount) =>
  `₦${Number(amount).toLocaleString("en-NG")}`;

const makeWhatsAppLink = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

function App() {
  const [slide, setSlide] = useState(0);
  const [activeCategory, setActiveCategory] = useState("All Collections");
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("preemi-cart")) || [];
    } catch {
      return [];
    }
  });
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [stylingForm, setStylingForm] = useState({
    name: "",
    phone: "",
    occasion: "",
    message: "",
  });
  const [formSent, setFormSent] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlide((current) => (current + 1) % slides.length);
    }, 10000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    localStorage.setItem("preemi-cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    document.body.style.overflow = cartOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [cartOpen]);

  const visibleProducts =
    activeCategory === "All Collections"
      ? products
      : products.filter((product) => product.category === activeCategory);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const addToCart = (product) => {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);

      if (existing) {
        return current.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...current, { ...product, quantity: 1 }];
    });

    setCartOpen(true);
  };

  const updateQuantity = (id, amount) => {
    setCart((current) =>
      current
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((current) => current.filter((item) => item.id !== id));
  };

  const checkout = () => {
    if (!cart.length) return;

    const orderLines = cart
      .map(
        (item) =>
          `${item.name} x ${item.quantity} - ${formatPrice(
            item.price * item.quantity
          )}`
      )
      .join("\n");

    const message = `Hello PREEMI, I would like to place an order.\n\n${orderLines}\n\nTotal: ${formatPrice(
      cartTotal
    )}\n\nPlease let me know the next steps.`;

    window.open(makeWhatsAppLink(message), "_blank", "noopener,noreferrer");
  };

  const submitStylingRequest = (event) => {
    event.preventDefault();

    const message = `Hello PREEMI, I would like to make a styling enquiry.\n\nName: ${stylingForm.name}\nPhone: ${stylingForm.phone}\nOccasion: ${stylingForm.occasion}\nAdditional details: ${stylingForm.message}`;

    window.open(makeWhatsAppLink(message), "_blank", "noopener,noreferrer");
    setFormSent(true);
  };

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <div className="preemi-site">
      <div className="announcement-bar">
        <span>PREEMI — DRESS WITH CONFIDENCE</span>
        <span className="announcement-right">
          <Clock size={12} /> ONLINE 24/7 · PORT HARCOURT
        </span>
      </div>

      <header className="site-header">
        <a className="brand-logo" href="#home" onClick={closeMobileMenu}>
          <img src="/images/preemi-logo.png" alt="PREEMI logo" />
          <span>PREEMI</span>
        </a>

        <nav className={`main-nav ${mobileMenuOpen ? "nav-open" : ""}`}>
          <a href="#home" onClick={closeMobileMenu}>Home</a>
          <a href="#collections" onClick={closeMobileMenu}>Collections</a>
          <a href="#about" onClick={closeMobileMenu}>Our Story</a>
          <a href="#styling" onClick={closeMobileMenu}>Styling</a>
          <a href="#contact" onClick={closeMobileMenu}>Contact</a>
        </nav>

        <div className="header-actions">
          <button
            className="cart-trigger"
            onClick={() => setCartOpen(true)}
            aria-label="Open shopping cart"
          >
            <ShoppingBag size={20} />
            <span>Bag</span>
            {cartCount > 0 && <b>{cartCount}</b>}
          </button>

          <button
            className="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-slides">
            {slides.map((item, index) => (
              <div
                key={item.image}
                className={`hero-slide hero-slide-${index + 1} ${
                  slide === index ? "active" : ""
                }`}
                style={{ backgroundImage: `url("${item.image}")` }}
              />
            ))}
          </div>

          <div className="hero-overlay" />

          <div className="hero-content" key={slide}>
            <span className="hero-eyebrow">{slides[slide].eyebrow}</span>
            <div className="gold-line" />
            <h1>{slides[slide].title}</h1>
            <p>{slides[slide].subtitle}</p>
            <a className="primary-button" href="#collections">
              {slides[slide].button}
              <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="hero-bottom">
            <span className="hero-index">
              0{slide + 1} <span>/ 0{slides.length}</span>
            </span>

            <div className="hero-dots">
              {slides.map((item, index) => (
                <button
                  key={item.image}
                  className={slide === index ? "active" : ""}
                  onClick={() => setSlide(index)}
                  aria-label={`Show slide ${index + 1}`}
                />
              ))}
            </div>

            <div className="hero-arrows">
              <button
                onClick={() =>
                  setSlide((slide - 1 + slides.length) % slides.length)
                }
                aria-label="Previous slide"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={() => setSlide((slide + 1) % slides.length)}
                aria-label="Next slide"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          <span className="hero-vertical-text">THE PREEMI EXPERIENCE</span>
        </section>

        <section className="intro-strip" id="about">
          <div className="intro-icon"><Sparkles size={22} /></div>
          <p>
            Style is more than what you wear. It is how you present yourself.
            <strong> Dress with Confidence.</strong>
          </p>
        </section>

        <section className="collections-section section-padding" id="collections">
          <div className="section-heading">
            <div>
              <span className="section-eyebrow">CURATED FOR YOU</span>
              <h2>Explore the <em>Collections</em></h2>
            </div>
            <p>
              Discover distinctive menswear made for every moment,
              from everyday expression to memorable occasions.
            </p>
          </div>

          <div className="category-filters">
            {categories.map((category) => (
              <button
                key={category}
                className={activeCategory === category ? "selected" : ""}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="product-grid">
            {visibleProducts.map((product, index) => (
              <article className="product-card" key={product.id}>
                <div className="product-image-wrap">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                  />
                  <span className="product-number">
                    0{product.id}
                  </span>
                  <button
                    className="quick-add"
                    onClick={() => addToCart(product)}
                    aria-label={`Add ${product.name} to bag`}
                  >
                    <Plus size={19} />
                  </button>
                </div>

                <div className="product-info">
                  <span className="product-category">{product.category}</span>
                  <div className="product-title-row">
                    <h3>{product.name}</h3>
                    <span>{formatPrice(product.price)}</span>
                  </div>
                  <p>{product.description}</p>
                  <button
                    className="add-to-bag"
                    onClick={() => addToCart(product)}
                  >
                    ADD TO BAG <ArrowRight size={15} />
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="catalogue-note">
            <span>PREEMI MENSWEAR</span>
            <span>THOUGHTFULLY SELECTED. DISTINCTIVELY YOU.</span>
          </div>
        </section>

        <section className="brand-statement">
          <div className="statement-image">
            <img src="/images/products/look-3.jpeg" alt="PREEMI fashion collection" />
          </div>
          <div className="statement-content">
            <span className="section-eyebrow">THE PREEMI STANDARD</span>
            <h2>Good style is<br /><em>never accidental.</em></h2>
            <div className="gold-line" />
            <p>
              At PREEMI, we believe every man deserves to express himself
              with confidence. Explore groom wears, casual styles and
              vintage-inspired pieces selected to make your presence count.
            </p>
            <a href="#collections" className="text-link">
              EXPLORE OUR COLLECTION <ArrowUpRight size={17} />
            </a>
          </div>
        </section>

        <section className="styling-section section-padding" id="styling">
          <div className="styling-heading">
            <span className="section-eyebrow">LET'S FIND YOUR LOOK</span>
            <h2>Make it <em>personal.</em></h2>
            <p>
              Have a special occasion or need help choosing a look?
              Send us your styling enquiry.
            </p>
          </div>

          <form className="styling-form" onSubmit={submitStylingRequest}>
            <div className="form-row">
              <label>
                YOUR NAME
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={stylingForm.name}
                  onChange={(e) =>
                    setStylingForm({ ...stylingForm, name: e.target.value })
                  }
                  required
                />
              </label>
              <label>
                PHONE NUMBER
                <input
                  type="tel"
                  placeholder="Enter your phone number"
                  value={stylingForm.phone}
                  onChange={(e) =>
                    setStylingForm({ ...stylingForm, phone: e.target.value })
                  }
                  required
                />
              </label>
            </div>

            <label>
              WHAT ARE YOU DRESSING FOR?
              <select
                value={stylingForm.occasion}
                onChange={(e) =>
                  setStylingForm({ ...stylingForm, occasion: e.target.value })
                }
                required
              >
                <option value="">Select an occasion</option>
                <option>Wedding / Groom styling</option>
                <option>Casual everyday wear</option>
                <option>Vintage styling</option>
                <option>Special occasion</option>
                <option>General enquiry</option>
              </select>
            </label>

            <label>
              ADDITIONAL DETAILS
              <textarea
                rows="4"
                placeholder="Tell us a little about the look you have in mind..."
                value={stylingForm.message}
                onChange={(e) =>
                  setStylingForm({ ...stylingForm, message: e.target.value })
                }
              />
            </label>

            <button type="submit" className="primary-button form-submit">
              SEND STYLING ENQUIRY <ArrowUpRight size={17} />
            </button>

            {formSent && (
              <p className="form-success">
                <Check size={16} /> Your enquiry has been prepared for WhatsApp.
              </p>
            )}
          </form>
        </section>

        <section className="contact-banner" id="contact">
          <div>
            <span className="section-eyebrow">YOUR NEXT LOOK STARTS HERE</span>
            <h2>Ready to make<br /><em>your statement?</em></h2>
          </div>
          <a
            className="primary-button"
            href={makeWhatsAppLink("Hello PREEMI, I would like to make an enquiry about your collection.")}
            target="_blank"
            rel="noreferrer"
          >
            TALK TO PREEMI <ArrowUpRight size={17} />
          </a>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="footer-logo" href="#home">
              <img src="/images/preemi-logo.png" alt="PREEMI" />
              <span>PREEMI</span>
            </a>
            <p>Dress with Confidence.</p>
            <span className="footer-description">
              Distinctive menswear for men who express themselves with confidence.
            </span>
          </div>

          <div className="footer-column">
            <h4>EXPLORE</h4>
            <a href="#home">Home</a>
            <a href="#collections">Collections</a>
            <a href="#about">Our Story</a>
            <a href="#styling">Styling</a>
          </div>

          <div className="footer-column">
            <h4>GET IN TOUCH</h4>
            <a href={makeWhatsAppLink("Hello PREEMI, I have an enquiry.")} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
            <a href="tel:+2348050829109">08050829109</a>
            <span>Port Harcourt, Nigeria</span>
            <span>Online 24/7</span>
          </div>

          <div className="footer-column footer-social">
            <h4>FOLLOW PREEMI</h4>
            <div className="social-links">
              <a
                href="https://www.instagram.com/mr.ibiye?hvrq=YWw0eG90dzczMDN5"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
              <a
                href="https://www.facebook.com/share/1Cm52ZYUxM/?mibextid=wwXIfr"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
              >
                <FaFacebookF />
              </a>
              <a
                href={makeWhatsAppLink("Hello PREEMI!")}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
              >
                <FaWhatsapp />
              </a>
            </div>
            <span>Follow us for the latest looks.</span>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} PREEMI. ALL RIGHTS RESERVED.</span>
          <span>PORT HARCOURT · NIGERIA</span>
          <a href="#home">BACK TO TOP ↑</a>
        </div>
        <div className="developer-credit">
          Developed by <a href="https://boms-portfolio.vercel.app/" target="_blank" rel="noreferrer">BOMS</a>
        </div>
      </footer>

      <a
        className="floating-whatsapp"
        href={makeWhatsAppLink("Hello PREEMI, I would like to make an enquiry.")}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with PREEMI on WhatsApp"
      >
        <FaWhatsapp />
      </a>

      {cartOpen && (
        <div className="cart-backdrop" onClick={() => setCartOpen(false)}>
          <aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="cart-header">
              <div>
                <span className="section-eyebrow">YOUR SELECTION</span>
                <h2>Shopping Bag ({cartCount})</h2>
              </div>
              <button
                className="cart-close"
                onClick={() => setCartOpen(false)}
                aria-label="Close cart"
              >
                <X />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <ShoppingBag size={42} />
                <h3>Your bag is waiting.</h3>
                <p>Explore the PREEMI collection and find your next look.</p>
                <button
                  className="primary-button"
                  onClick={() => {
                    setCartOpen(false);
                    document.getElementById("collections")?.scrollIntoView({
                      behavior: "smooth",
                    });
                  }}
                >
                  EXPLORE COLLECTION <ArrowRight size={16} />
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item) => (
                    <div className="cart-item" key={item.id}>
                      <img src={item.image} alt={item.name} />
                      <div className="cart-item-info">
                        <span>{item.category}</span>
                        <h3>{item.name}</h3>
                        <strong>{formatPrice(item.price)}</strong>
                        <div className="quantity-control">
                          <button onClick={() => updateQuantity(item.id, -1)}>
                            <Minus size={13} />
                          </button>
                          <span>{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, 1)}>
                            <Plus size={13} />
                          </button>
                        </div>
                      </div>
                      <button
                        className="remove-item"
                        onClick={() => removeFromCart(item.id)}
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="cart-footer">
                  <div className="cart-total">
                    <span>SUBTOTAL</span>
                    <strong>{formatPrice(cartTotal)}</strong>
                  </div>
                  <p>Order details will be sent to PREEMI through WhatsApp.</p>
                  <button className="primary-button checkout-button" onClick={checkout}>
                    CHECKOUT ON WHATSAPP <ArrowUpRight size={17} />
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}

export default App;
