import { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import ProductList from "./components/ProductList";
import CheckoutForm from "./components/CheckoutForm";
import AdminPanel from "./components/AdminPanel";
import productsSeed from "./data/products.json";
import adminAccount from "./data/admin.json";
import comicBg from "./assets/persona-comic-bg.png";
import "./styles/style.css";

// Register the ScrambleTextPlugin (loaded from CDN)
gsap.registerPlugin(window.ScrambleTextPlugin);

function App() {
  const [products, setProducts] = useState(productsSeed);
  const [cart, setCart] = useState([]);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const bgVisualsRef = useRef();
  const titleRef = useRef();
  const titleTextRef = useRef();
  const comicFxRef = useRef();

  useEffect(() => {
    const ctx = gsap.context(() => {
      const shards = bgVisualsRef.current?.children ?? [];
      gsap.from(shards, {
        opacity: 0,
        scale: 0.5,
        stagger: {
          each: 0.1,
          from: "random"
        },
        duration: 1.5,
        ease: "power3.out",
        repeat: -1,
        yoyo: true
      });

      const titleChars = titleRef.current?.children ?? [];
      gsap.from(titleChars, {
        y: 100,
        opacity: 0,
        stagger: 0.05,
        duration: 1,
        ease: "back.out(1.7)",
        delay: 1.5
      });

      gsap.to(titleTextRef.current, {
        scrambleText: {
          text: "PERSONA STORE",
          chars: "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*",
          speed: 0.3,
          delimiter: ""
        },
        duration: 1,
        delay: 0.5
      });

      const fxBits = comicFxRef.current?.children ?? [];
      gsap.fromTo(
        fxBits,
        { y: 0, rotate: 0, opacity: 0.25 },
        {
          y: -24,
          rotate: 4,
          opacity: 0.62,
          stagger: { each: 0.2, from: "random" },
          duration: 2.8,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true
        }
      );
    });

    return () => ctx.revert();
  }, []);

  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  const addToCart = (product) => {
    setCart([...cart, product]);
    gsap.to(".cart-status", { scale: 1.2, duration: 0.2, yoyo: true, repeat: 1 });
  };

  const handleOrderSuccess = () => {
    setCart([]);
    setIsSuccess(true);
    setShowCheckout(false);

    setTimeout(() => {
      setIsSuccess(false);
    }, 3500);
  };

  const createProduct = (newProduct) => {
    setProducts((prev) => {
      const maxId = prev.reduce((max, item) => Math.max(max, item.id), 0);
      return [...prev, { id: maxId + 1, ...newProduct }];
    });
  };

  const updateProduct = (id, updatedProduct) => {
    setProducts((prev) =>
      prev.map((product) => (product.id === id ? { ...product, ...updatedProduct } : product))
    );
  };

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((product) => product.id !== id));
    setCart((prev) => prev.filter((product) => product.id !== id));
  };

  return (
    <div className="store-wrapper" style={{ "--comic-bg": `url(${comicBg})` }}>
      <div className="comic-fx" ref={comicFxRef} aria-hidden="true">
        <div className="comic-burst burst-1"></div>
        <div className="comic-burst burst-2"></div>
        <div className="comic-burst burst-3"></div>
        <div className="comic-burst burst-4"></div>
      </div>

      <div className="p5-background-visuals" ref={bgVisualsRef}>
        <div className="p5-shard shard-1"></div>
        <div className="p5-shard shard-2"></div>
        <div className="p5-shard shard-3"></div>
        <div className="p5-shard shard-4"></div>
        <div className="p5-star star-1">★</div>
        <div className="p5-star star-2">★</div>
      </div>

      {isSuccess && (
        <div className="success-overlay">
          <div className="victory-text p5-title-font">MISSION<br/>COMPLETE</div>
        </div>
      )}

      <header className="p5-header">
        <div className="p5-header-cloud cloud-left" aria-hidden="true"></div>
        <div className="p5-header-cloud cloud-right" aria-hidden="true"></div>
        <h1 ref={titleRef} className="p5-title-font p5-logo-badge">
          <img src="https://media.tenor.com/3415022122425697676.gif" alt="Persona 5 Sticker" className="persona-gif-note" />
          <span className="p5-sticker">★</span>
          <span ref={titleTextRef} className="p5-char gif-title-text">PERSONA STORE</span>
        </h1>
        <div className="status-banners">
            <div className="p5-banner cart-status">CART: {cart.length} ITEMS</div>
            <div className="p5-banner mission-status">MISSION: BUY YOUR FAVORITE GAMES</div>
        </div>
        <div className="admin-toggle-row">
          <button className="back-btn" onClick={() => setShowAdmin(false)}>
            SHOP VIEW
          </button>
          <button className="proceed-btn" onClick={() => setShowAdmin(true)}>
            ADMIN VIEW
          </button>
        </div>
      </header>

      <main className="main-container">
        {showAdmin ? (
          <AdminPanel
            adminAccount={adminAccount}
            products={products}
            onCreateProduct={createProduct}
            onUpdateProduct={updateProduct}
            onDeleteProduct={deleteProduct}
          />
        ) : !showCheckout ? (
          <>
            <ProductList products={products} addToCart={addToCart} />
            {cart.length > 0 && (
              <div className="btn-center">
                <button className="proceed-btn P5Style" onClick={() => setShowCheckout(true)}>
                  PROCEED TO CHECKOUT
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="checkout-view">
             <button className="back-btn P5Style" onClick={() => setShowCheckout(false)}>
               ← RETURN TO SHOP
             </button>
             <CheckoutForm total={totalPrice} onOrderSuccess={handleOrderSuccess} />
          </div>
        )}
      </main>
    </div>
  );
}
export default App;