import React, { useEffect, useMemo, useRef, useState } from "react";
import { Search, UserCircle2, ShoppingBag } from "lucide-react";
import heroImage from "../assets/hero-web.png";
import StoresSection from "./StoresSection";
const lookRows = [
  {
    id: 1,
    left: {
      image: heroImage,
      items: [
        ["White Shirt", "$120"],
        ["Knit Vest (White & Green)", "$140"],
        ["Stone Beige Trousers", "$180"],
        ["Slim Frame Sunglasses", "$90"],
      ],
      total: "$530",
    },
    center: heroImage,
    right: {
      items: [
        ["Gray-Brown Checked Blazer", "$220"],
        ["Gray-Brown Checked Trousers", "$190"],
        ["Turtleneck", "$95"],
        ["Brown Leather Belt", "$60"],
        ["Sunglasses with Plastic Frame", "$110"],
      ],
      total: "$731",
    },
  },
  {
    id: 2,
    left: {
      items: [
        ["Beige Linen Blazer", "$340"],
        ["Beige Linen Trousers", "$210"],
        ["White Shirt", "$120"],
        ["Blue Silk Tie", "$80"],
        ["Blue Pocket Square", "$40"],
        ["Silver Cufflinks with White Ivory", "$75"],
      ],
      total: "$735",
    },
    center: heroImage,
    right: {
      items: [
        ["Long Sleeve Polo", "$110"],
        ["Gray Linen Trousers", "$180"],
      ],
      total: "$290",
    },
  },
  {
    id: 3,
    left: {
      image: heroImage,
      items: [
        ["White Linen Shirt", "$150"],
        ["White Linen Shorts", "$130"],
        ["Brown Leather Belt", "$60"],
        ["Brown Sunglasses", "$120"],
      ],
      total: "$460",
    },
    center: heroImage,
    right: {
      items: [
        ["Gray Button-Up Shirt", "$140"],
        ["White Trousers", "$180"],
        ["Brown Leather Belt", "$60"],
        ["Beige Trench Coat", "$420"],
      ],
      total: "$800",
    },
  },
];

const popularProducts = [
  ["White Linen Shirt", "$150"],
  ["Light Knit Vest", "$120"],
  ["Dark Green Polo", "$110"],
  ["White Linen Shorts", "$130"],
  ["Beige Trench Coat", "$370"],
  ["Light Gray Suit", "$315"],
  ["Linen Trousers", "$130"],
  ["Beige Linen Suit", "$380"],
];

function PriceList({ items = [], total = "$0" }) {
  return (
    <div className="ym-price-list">
      {items.map(([name, price]) => (
        <div className="ym-price-row" key={`${name}-${price}`}>
          <span>{name}</span>
          <strong>{price}</strong>
        </div>
      ))}

      <div className="ym-divider" />

      <div className="ym-total-row">
        <span>Total Look Price</span>
        <strong>{total}</strong>
      </div>

      <button className="ym-outline-btn">Add Outfit to Cart</button>
    </div>
  );
}

function ProductCard({ title, price, image }) {
  return (
    <article className="ym-product-card">
      <div className="ym-product-thumb">
        <img src={image} alt={title} />
      </div>
      <div className="ym-product-meta">
        <span>{title}</span>
        <strong>{price}</strong>
      </div>
    </article>
  );
}

export default function YoxMenLandingPage() {
  const heroRef = useRef(null);
  const heroImageRef = useRef(null);
  const heroTitleRef = useRef(null);
  const heroScriptRef = useRef(null);
  const navRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeFilter, setActiveFilter] = useState("Summer Collection 2026");

  const productImages = useMemo(() => Array.from({ length: 8 }, () => heroImage), []);

  useEffect(() => {
    const img = new Image();
    img.src = heroImage;
    img.onload = () => setIsLoaded(true);
    img.onerror = () => setIsLoaded(true);
  }, []);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    let animationFrame = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const animate = () => {
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;

      if (heroImageRef.current) {
        heroImageRef.current.style.transform = `scale(1.045) translate3d(${currentX * -18}px, ${currentY * -18}px, 0)`;
      }
      if (heroTitleRef.current) {
        heroTitleRef.current.style.transform = `translate3d(${currentX * -10}px, ${currentY * 4}px, 0)`;
      }
      if (heroScriptRef.current) {
        heroScriptRef.current.style.transform = `translate3d(${currentX * 10}px, ${currentY * 8}px, 0)`;
      }
      if (navRef.current) {
        navRef.current.style.transform = `translate3d(0, ${currentY * -3}px, 0)`;
      }

      animationFrame = requestAnimationFrame(animate);
    };

    const onMove = (event) => {
      const rect = hero.getBoundingClientRect();
      targetX = (event.clientX - rect.left) / rect.width - 0.5;
      targetY = (event.clientY - rect.top) / rect.height - 0.5;
    };

    const onLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    animationFrame = requestAnimationFrame(animate);
    hero.addEventListener("mousemove", onMove);
    hero.addEventListener("mouseleave", onLeave);

    return () => {
      cancelAnimationFrame(animationFrame);
      hero.removeEventListener("mousemove", onMove);
      hero.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY;
      const fade = Math.max(0.18, 1 - scrollY / 800);

      if (heroTitleRef.current) heroTitleRef.current.style.opacity = String(fade);
      if (heroScriptRef.current) heroScriptRef.current.style.opacity = String(Math.max(0.2, 1 - scrollY / 900));
      if (navRef.current) {
        navRef.current.style.background = scrollY > 20 ? "rgba(255,255,255,0.82)" : "rgba(255,255,255,0.08)";
        navRef.current.style.backdropFilter = scrollY > 20 ? "blur(18px)" : "blur(6px)";
        navRef.current.style.boxShadow = scrollY > 20 ? "0 8px 30px rgba(44,34,25,0.06)" : "none";
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="ym-page">
      <section ref={heroRef} className={`ym-hero ${isLoaded ? "is-loaded" : ""}`}>
        <div className="ym-loader">
          <div className="ym-loader-line" />
        </div>

        <header ref={navRef} className="ym-nav">
          <nav className="ym-nav-links">
            <a href="#shop">Shop</a>
            <a href="#outfits">Outfits</a>
            <a href="#about">About Us</a>
            <a href="#care">Customer Care</a>
          </nav>

          <a href="#top" className="ym-logo">Yox-men</a>

          <div className="ym-nav-icons">
            <button aria-label="Search"><Search size={18} strokeWidth={1.7} /></button>
            <button aria-label="Account"><UserCircle2 size={18} strokeWidth={1.7} /></button>
            <button aria-label="Shopping bag"><ShoppingBag size={18} strokeWidth={1.7} /></button>
          </div>
        </header>

        <div ref={heroImageRef} className="ym-hero-image-wrap">
          <img src={heroImage} alt="Yox-Men Summer 2026" className="ym-hero-image" />
        </div>

        <div className="ym-hero-overlay" />

        <div className="ym-hero-copy">
          <h1 ref={heroTitleRef} className="ym-hero-title">SUMMER</h1>
          <div ref={heroScriptRef} className="ym-hero-script">Collection</div>
          <div className="ym-hero-year">2026</div>
        </div>
      </section>

      <main className="ym-main">
        <section id="outfits" className="ym-section ym-breakdown">
          <div className="ym-section-head ym-breakdown-head">
            <h2><span>The</span> Look Breakdown</h2>
            <p>
              Effortless style, made simple. Shop the complete outfit with one click—each piece carefully selected for a refined, timeless look.
              Find the details, see the quality, and build your wardrobe with confidence.
            </p>
          </div>

          <div className="ym-breakdown-list">
            {lookRows.map((row, index) => (
              <div className={`ym-look-row ${index === 1 ? "is-wide" : ""}`} key={row.id}>
                {row.left.image ? (
                  <div className="ym-look-col ym-look-visual">
                    <div className="ym-look-photo">
                      <img src={row.left.image} alt={`Look ${row.id} left`} />
                    </div>
                  </div>
                ) : (
                  <div className="ym-look-col ym-look-pricing">
                    <PriceList items={row.left.items} total={row.left.total} />
                  </div>
                )}

                {row.left.image ? (
                  <div className="ym-look-col ym-look-pricing"><PriceList items={row.left.items} total={row.left.total} /></div>
                ) : (
                  <div className="ym-look-col ym-look-visual is-wide-photo">
                    <div className="ym-look-photo">
                      <img src={row.center} alt={`Look ${row.id} center`} />
                    </div>
                  </div>
                )}

                {row.left.image ? (
                  <div className="ym-look-col ym-look-visual">
                    <div className="ym-look-photo">
                      <img src={row.center} alt={`Look ${row.id} center`} />
                    </div>
                  </div>
                ) : null}

                <div className="ym-look-col ym-look-pricing">
                  <PriceList items={row.right.items} total={row.right.total} />
                </div>
              </div>
            ))}
          </div>

          <div className="ym-breakdown-footer">
            <p>
              Our outfits are meticulously designed by fashion experts to save you time while ensuring a refined, cohesive look. Every piece is thoughtfully selected for its perfect balance of texture, materials, and seasonal adaptability—so you can step out with confidence, no matter the occasion.
            </p>
            <button className="ym-dark-btn">View All Outfits</button>
          </div>
        </section>

        <section id="shop" className="ym-section ym-products">
          <div className="ym-section-head ym-products-head">
            <h2><span>Popular</span> Products</h2>
          </div>

          <div className="ym-filter-bar">
            {[
              "Summer Collection 2026",
              "Best Sellers",
              "New Arrivals",
              "Sale",
            ].map((label) => (
              <button
                key={label}
                className={`ym-filter-pill ${activeFilter === label ? "is-active" : ""}`}
                onClick={() => setActiveFilter(label)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="ym-product-grid">
            {popularProducts.map(([title, price], index) => (
              <ProductCard
                key={`${title}-${index}`}
                title={title}
                price={price}
                image={productImages[index]}
              />
            ))}
          </div>

          <button className="ym-load-more">Load More</button>
        </section>

        <section id="shop" className="ym-section ym-products">
          <div className="ym-section-head ym-products-head">
            <h2><span>Our</span> Stores</h2>
          </div>
          <StoresSection />
        </section>
      </main>

      <footer id="care" className="ym-footer">
        <div className="ym-footer-brand">
          <a href="#top" className="ym-logo is-footer">yox-men</a>
          <ul>
            <li>info@yox-men.com</li>
            <li>+971 4388 2688</li>
            <li>113 Fashion Avenue, Suite 45, New York, NY 10001, USA</li>
          </ul>
        </div>

        <div className="ym-footer-col">
          <h4>Company</h4>
          <a href="#about">About Us</a>
          <a href="#">FAQ</a>
          <a href="#">Returns & Exchanges</a>
          <a href="#">Shipping Information</a>
          <a href="#">Size Guide</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms & Conditions</a>
        </div>

        <div className="ym-footer-col">
          <h4>Shop</h4>
          <a href="#">Summer Collection 2026</a>
          <a href="#">Outfits</a>
          <a href="#">Essentials</a>
          <a href="#">Best Sellers</a>
          <a href="#">Sale</a>
        </div>

        <div className="ym-footer-col ym-footer-subscribe">
          <h4>Stay Connected</h4>
          <p>Subscribe to our newsletter for the latest updates, offers, and exclusive releases.</p>
          <div className="ym-subscribe-row">
            <input type="email" placeholder="Email Address" />
            <button>Subscribe</button>
          </div>
          <div className="ym-socials">
            {/* <a href="#" aria-label="Instagram"><Instagram size={16} /></a>
            <a href="#" aria-label="Facebook"><Facebook size={16} /></a>
            <a href="#" aria-label="Pinterest"><CircleDollarSign size={16} /></a> */}
          </div>
        </div>
      </footer>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@400;500;600;700;800&display=swap');

        :root {
          --ym-cream: #f4f0ea;
          --ym-cream-2: #efe8de;
          --ym-brown: #5a3416;
          --ym-brown-deep: #3e2411;
          --ym-text: #32231b;
          --ym-line: rgba(77, 54, 38, 0.18);
          --ym-white: #f8f6f2;
        }

        * {
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          margin: 0;
          background: var(--ym-cream);
          color: var(--ym-text);
          font-family: "Inter", sans-serif;
        }

        a {
          color: inherit;
          text-decoration: none;
        }

        button,
        input {
          font: inherit;
        }

        .ym-page {
          background: var(--ym-cream);
        }

        .ym-hero {
          position: relative;
          min-height: 100svh;
          overflow: hidden;
          background: #bfe3f5;
        }

        .ym-loader {
          position: absolute;
          inset: 0;
          z-index: 50;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          padding-bottom: 5rem;
          background: #bfe3f5;
          transition: opacity 0.7s ease, visibility 0.7s ease;
        }

        .ym-hero.is-loaded .ym-loader {
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
        }

        .ym-loader-line {
          width: min(240px, 38vw);
          height: 1px;
          background: rgba(50, 35, 27, 0.18);
          overflow: hidden;
          position: relative;
        }

        .ym-loader-line::after {
          content: "";
          position: absolute;
          inset: 0;
          background: rgba(50, 35, 27, 0.86);
          animation: ymLoad 1.35s ease-in-out infinite;
        }

        @keyframes ymLoad {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }

        .ym-nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 40;
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;
          padding: 1rem 2rem;
          transition: 0.35s ease;
        }

        .ym-nav-links,
        .ym-nav-icons {
          display: flex;
          align-items: center;
          gap: 1.4rem;
        }

        .ym-nav-links a {
          font-size: 0.8rem;
          font-weight: 500;
          position: relative;
        }

        .ym-nav-links a::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: -0.35rem;
          width: 100%;
          height: 1px;
          background: currentColor;
          transform: scaleX(0);
          transform-origin: right;
          transition: transform 0.35s ease;
        }

        .ym-nav-links a:hover::after {
          transform: scaleX(1);
          transform-origin: left;
        }

        .ym-logo {
          justify-self: center;
          font-family: "Cormorant Garamond", serif;
          font-size: clamp(2rem, 3vw, 3rem);
          font-style: italic;
          font-weight: 700;
          letter-spacing: -0.03em;
          color: var(--ym-brown-deep);
        }

        .ym-nav-icons {
          justify-content: flex-end;
        }

        .ym-nav-icons button {
          border: 0;
          background: transparent;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: var(--ym-text);
          transition: transform 0.28s ease, opacity 0.28s ease;
        }

        .ym-nav-icons button:hover {
          transform: translateY(-1px);
          opacity: 0.66;
        }

        .ym-hero-image-wrap {
          position: absolute;
          inset: -2.5%;
          will-change: transform;
        }

        .ym-hero-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center center;
          display: block;
          user-select: none;
          -webkit-user-drag: none;
          pointer-events: none;
        }

        .ym-hero-overlay {
          position: absolute;
          inset: 0;
          background:
            linear-gradient(to bottom, rgba(255,255,255,0.06), transparent 18%),
            linear-gradient(to top, rgba(30,16,8,0.34), transparent 28%);
        }

        .ym-hero-copy {
          position: absolute;
          inset: 0;
          z-index: 4;
          pointer-events: none;
        }

        .ym-hero-title {
          position: absolute;
          left: 2.2%;
          bottom: 4.5%;
          margin: 0;
          font-size: clamp(5rem, 10vw, 16rem);
          line-height: 0.82;
          letter-spacing: -0.04em;
          font-weight: 800;
          color: var(--ym-white);
          text-transform: uppercase;
          animation: ymRevealUp 1.5s cubic-bezier(.2,.8,.2,1) both .15s;
        }

        .ym-hero-script {
          position: absolute;
          left: 17%;
          bottom: 1.3%;
          font-family: "Cormorant Garamond", serif;
          font-size: clamp(3.6rem, 9vw, 8rem);
          line-height: 0.9;
          font-style: italic;
          color: var(--ym-brown);
          letter-spacing: -0.05em;
          animation: ymRevealSoft 1.65s cubic-bezier(.2,.8,.2,1) both .55s;
        }

        .ym-hero-year {
          position: absolute;
          right: 3.5%;
          bottom: 6.3%;
          font-size: clamp(1rem, 2vw, 1.85rem);
          color: var(--ym-white);
          animation: ymRevealSoft 1.5s ease both .95s;
        }

        @keyframes ymRevealUp {
          from {
            opacity: 0;
            transform: translateY(60px) scale(.97);
            clip-path: inset(100% 0 0 0);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
            clip-path: inset(0 0 0 0);
          }
        }

        @keyframes ymRevealSoft {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .ym-main {
          background: var(--ym-cream);
        }

        .ym-section {
          padding: 5rem 1.5rem;
        }

        .ym-breakdown {
          max-width: 1440px;
          margin: 0 auto;
        }

        .ym-section-head {
          display: grid;
          grid-template-columns: 1.2fr .8fr;
          gap: 2rem;
          align-items: end;
          margin-bottom: 2.5rem;
        }

        .ym-section-head h2 {
          margin: 0;
          color: var(--ym-brown);
          text-transform: uppercase;
          font-size: clamp(2.5rem, 6vw, 5.6rem);
          line-height: .9;
          letter-spacing: -0.05em;
          font-weight: 800;
        }

        .ym-section-head h2 span {
          font-family: "Cormorant Garamond", serif;
          font-style: italic;
          font-weight: 500;
          text-transform: none;
          margin-right: .5rem;
        }

        .ym-section-head p {
          margin: 0;
          font-size: .98rem;
          line-height: 1.75;
          color: rgba(50, 35, 27, .72);
          max-width: 34rem;
          justify-self: end;
        }

        .ym-breakdown-list {
          display: grid;
          gap: 3rem;
        }

        .ym-look-row {
          display: grid;
          grid-template-columns: 1.15fr .9fr 1.15fr .9fr;
          gap: 1rem;
          align-items: stretch;
        }

        .ym-look-col {
          min-width: 0;
        }

        .ym-look-photo {
          position: relative;
          height: 100%;
          min-height: 28rem;
          overflow: hidden;
          background: #d9d0c5;
        }

        .ym-look-photo img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 35%;
          display: block;
          transition: transform .7s cubic-bezier(.2,.8,.2,1);
        }

        .ym-look-photo:hover img,
        .ym-product-thumb:hover img {
          transform: scale(1.05);
        }

        .ym-price-list {
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          background: rgba(255,255,255,.45);
          border: 1px solid var(--ym-line);
          padding: 1rem .95rem 1rem;
        }

        .ym-price-row,
        .ym-total-row {
          display: flex;
          justify-content: space-between;
          gap: 1rem;
          align-items: flex-start;
          padding: .48rem 0;
          font-size: .78rem;
          color: var(--ym-text);
        }

        .ym-price-row strong,
        .ym-total-row strong {
          font-weight: 600;
          white-space: nowrap;
        }

        .ym-divider {
          height: 1px;
          background: var(--ym-line);
          margin: .8rem 0;
        }

        .ym-total-row {
          margin-bottom: .95rem;
          color: rgba(50,35,27,.82);
        }

        .ym-outline-btn,
        .ym-dark-btn,
        .ym-load-more,
        .ym-filter-pill,
        .ym-subscribe-row button {
          transition: .3s ease;
          cursor: pointer;
        }

        .ym-outline-btn {
          align-self: flex-start;
          border: 1px solid var(--ym-line);
          background: transparent;
          color: var(--ym-brown-deep);
          padding: .72rem 1rem;
          font-size: .78rem;
          font-weight: 600;
        }

        .ym-outline-btn:hover {
          background: var(--ym-brown-deep);
          color: #fff;
        }

        .ym-breakdown-footer {
          margin-top: 2.2rem;
          display: flex;
          justify-content: space-between;
          gap: 2rem;
          align-items: center;
        }

        .ym-breakdown-footer p {
          margin: 0;
          max-width: 54rem;
          color: rgba(50,35,27,.74);
          line-height: 1.8;
          font-size: .95rem;
        }

        .ym-dark-btn {
          border: 0;
          background: var(--ym-brown-deep);
          color: #fff;
          padding: .95rem 1.3rem;
          white-space: nowrap;
        }

        .ym-dark-btn:hover,
        .ym-subscribe-row button:hover {
          background: #241207;
        }

        .ym-products {
          max-width: 1440px;
          margin: 0 auto;
          padding-top: 4rem;
        }

        .ym-products-head {
          grid-template-columns: 1fr;
          margin-bottom: 1.8rem;
        }

        .ym-filter-bar {
          display: flex;
          flex-wrap: wrap;
          gap: .8rem;
          margin-bottom: 2rem;
        }

        .ym-filter-pill {
          border: 1px solid var(--ym-line);
          background: transparent;
          color: var(--ym-text);
          padding: .72rem 1rem;
          font-size: .82rem;
        }

        .ym-filter-pill.is-active,
        .ym-filter-pill:hover {
          background: rgba(90,52,22,.08);
          border-color: rgba(90,52,22,.22);
        }

        .ym-product-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1rem;
        }

        .ym-product-card {
          display: flex;
          flex-direction: column;
          gap: .7rem;
        }

        .ym-product-thumb {
          aspect-ratio: .82 / 1;
          overflow: hidden;
          background: #d9d0c5;
        }

        .ym-product-thumb img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 35%;
          display: block;
          transition: transform .7s cubic-bezier(.2,.8,.2,1);
        }

        .ym-product-meta {
          display: flex;
          justify-content: space-between;
          gap: 1rem;
          font-size: .82rem;
        }

        .ym-load-more {
          display: inline-flex;
          margin: 2rem auto 0;
          border: 0;
          background: transparent;
          color: rgba(50,35,27,.7);
          font-size: .9rem;
          padding: .35rem .7rem;
        }

        .ym-load-more:hover {
          color: var(--ym-brown-deep);
        }

        .ym-footer {
          display: grid;
          grid-template-columns: 1.1fr .8fr .8fr 1.2fr;
          gap: 2rem;
          padding: 3rem 1.5rem 4rem;
          max-width: 1440px;
          margin: 0 auto;
          border-top: 1px solid var(--ym-line);
        }

        .ym-logo.is-footer {
          justify-self: start;
          display: inline-block;
          margin-bottom: 1rem;
        }

        .ym-footer-brand ul {
          list-style: none;
          padding: 0;
          margin: 0;
          display: grid;
          gap: .7rem;
          color: rgba(50,35,27,.72);
          font-size: .88rem;
          line-height: 1.65;
        }

        .ym-footer-col {
          display: flex;
          flex-direction: column;
          gap: .7rem;
        }

        .ym-footer-col h4 {
          margin: 0 0 .6rem;
          color: var(--ym-brown-deep);
          text-transform: uppercase;
          font-size: .88rem;
          letter-spacing: .04em;
        }

        .ym-footer-col a,
        .ym-footer-subscribe p {
          color: rgba(50,35,27,.72);
          font-size: .88rem;
          line-height: 1.65;
        }

        .ym-subscribe-row {
          display: flex;
          gap: .75rem;
          margin-top: .4rem;
        }

        .ym-subscribe-row input {
          flex: 1;
          min-width: 0;
          border: 1px solid var(--ym-line);
          background: rgba(255,255,255,.6);
          padding: .9rem 1rem;
          outline: none;
        }

        .ym-subscribe-row button {
          border: 0;
          background: var(--ym-brown-deep);
          color: #fff;
          padding: .9rem 1.2rem;
        }

        .ym-socials {
          display: flex;
          gap: .8rem;
          margin-top: 1rem;
        }

        .ym-socials a {
          width: 2rem;
          height: 2rem;
          border: 1px solid var(--ym-line);
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .ym-socials a:hover {
          background: rgba(90,52,22,.08);
        }

        @media (max-width: 1200px) {
          .ym-look-row {
            grid-template-columns: 1fr 1fr;
          }

          .ym-look-row.is-wide .ym-look-pricing:first-child {
            order: 1;
          }

          .ym-look-row.is-wide .is-wide-photo {
            order: 2;
          }

          .ym-product-grid {
            grid-template-columns: repeat(3, 1fr);
          }

          .ym-footer {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 900px) {
          .ym-nav {
            padding: .9rem 1rem;
            grid-template-columns: 1fr auto auto;
            gap: .8rem;
          }

          .ym-nav-links {
            gap: .8rem;
            flex-wrap: wrap;
          }

          .ym-nav-links a:nth-child(4) {
            display: none;
          }

          .ym-section-head {
            grid-template-columns: 1fr;
          }

          .ym-section-head p {
            justify-self: start;
          }

          .ym-breakdown-footer {
            flex-direction: column;
            align-items: flex-start;
          }

          .ym-product-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 640px) {
          .ym-hero {
            min-height: 88svh;
          }

          .ym-nav-links a:nth-child(3),
          .ym-nav-links a:nth-child(4) {
            display: none;
          }

          .ym-logo {
            font-size: 2rem;
          }

          .ym-nav-icons {
            gap: .55rem;
          }

          .ym-hero-title {
            left: 2.8%;
            bottom: 14%;
            font-size: 23vw;
          }

          .ym-hero-script {
            left: 12%;
            bottom: 8.4%;
            font-size: 15vw;
          }

          .ym-hero-year {
            right: 4%;
            bottom: 17.5%;
          }

          .ym-section {
            padding: 3.4rem 1rem;
          }

          .ym-look-row,
          .ym-product-grid,
          .ym-footer {
            grid-template-columns: 1fr;
          }

          .ym-look-photo {
            min-height: 22rem;
          }

          .ym-subscribe-row {
            flex-direction: column;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          html {
            scroll-behavior: auto;
          }

          *, *::before, *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </div>
  );
}
