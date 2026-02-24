import { useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import bags from "../data/bagsData";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const navigate = useNavigate();
  const carouselRef = useRef(null);
  const [heroIndex, setHeroIndex] = useState(0);

  const heroImages = [
    "https://images.ctfassets.net/brzb6u29244a/4UdVtd20HBREddr0HSyb8L/b6baef8c4d15db4ebf25f851e0b0a9c3/HeroCategory-Desktop_Gucci-SS26-NOV25-251105-VL-GUC-S26-SL-MAIN-0828FINAL_001_Default.png?w=4000&fm=avif&q=50",
    "https://images.ctfassets.net/brzb6u29244a/4jVHKduEs2jjQjcmnz393q/34793149c61ca04e00bb94b26158fc98/LandscapeXL_Gucci-SS26-DEC25-MAIN-0039FINAL_001_Default.png?w=2000&fm=avif&q=50",
    "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1200&q=80"
  ];

  // Hero slider auto-change
  useEffect(() => {
    const interval = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Auto-scroll featured carousel
  useEffect(() => {
    const scrollAmount = 1;
    let req;
    const scroll = () => {
      if (carouselRef.current) {
        carouselRef.current.scrollLeft += scrollAmount;
        if (carouselRef.current.scrollLeft >= carouselRef.current.scrollWidth - carouselRef.current.clientWidth) {
          carouselRef.current.scrollLeft = 0;
        }
      }
      req = requestAnimationFrame(scroll);
    };
    scroll();
    return () => cancelAnimationFrame(req);
  }, []);

  return (
    <div className="home">

      {/* Hero Slider */}
      <section className="hero-pro">
        <div
          className="hero-background"
          style={{ backgroundImage: `url(${heroImages[heroIndex]})` }}
        />
        <div className="hero-overlay">
          <h1>LuxuryBags</h1>
          <p>Exclusive branded bags that define your style.</p>
          <button className="btn-primary" onClick={() => navigate("/bags")}>
            Shop Collection
          </button>
        </div>
      </section>

      {/* Featured Products Carousel */}
      <section className="featured-pro">
        <h2>Featured Bags</h2>
        <div className="carousel" ref={carouselRef}>
          {bags.map((bag) => (
            <ProductCard key={bag.id} bag={bag} />
          ))}
        </div>
      </section>

      {/* Highlights Section */}
      <section className="highlights-pro">
        <h2>Why Choose LuxuryBags?</h2>
        <div className="highlight-cards">
          <div className="highlight">
            <h3>Authentic Products</h3>
            <p>Every bag is 100% genuine, crafted with the finest materials.</p>
          </div>
          <div className="highlight">
            <h3>Worldwide Shipping</h3>
            <p>Fast and secure delivery to any corner of the world.</p>
          </div>
          <div className="highlight">
            <h3>Exclusive Collections</h3>
            <p>Access limited edition and members-only bags.</p>
          </div>
        </div>
      </section>

    </div>
  );
}
