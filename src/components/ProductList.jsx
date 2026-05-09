import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function ProductList({ products, addToCart }) {
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(cardsRef.current, {
        y: 50,
        opacity: 0,
        stagger: 0.1,
        duration: 0.6,
        ease: "power2.out",
        onComplete: () => {
          gsap.set(cardsRef.current, { clearProps: "all" });
        }
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="product-grid">
      {products.map((toy, i) => (
        <div 
          key={toy.id} 
          ref={el => cardsRef.current[i] = el}
          className="toy-card"
        >
          <div className="toy-img-container">
            <img src={toy.image} alt={toy.name} className="toy-image"/>
          </div>
          <div className="card-info">
             <h3>{toy.name}</h3>
             <div className="price-tag">${toy.price}</div>
          </div>
          <button className="add-btn" onClick={() => addToCart(toy)}>ADD TO CART</button>
        </div>
      ))}
    </div>
  );
}