export default function Services() {
  return (
    <div className="services-container">
      <h1 className="services-title">Luxury Services</h1>
      <p className="services-subtitle">
        Experience premium care tailored for our exclusive clientele.
      </p>

      <div className="services-grid">

        <div className="service-card">
          <div className="icon">🚚</div>
          <h3>Worldwide Free Shipping</h3>
          <p>
            Complimentary insured shipping on all orders. Delivered securely to your doorstep anywhere in the world.
          </p>
        </div>

        <div className="service-card">
          <div className="icon">🎁</div>
          <h3>Luxury Gift Wrapping</h3>
          <p>
            Elegant signature packaging with personalized message cards, perfect for special occasions.
          </p>
        </div>

        <div className="service-card">
          <div className="icon">💎</div>
          <h3>Exclusive Membership</h3>
          <p>
            Early access to limited collections, private sales, and VIP invitations to luxury events.
          </p>
        </div>

        <div className="service-card">
          <div className="icon">🔒</div>
          <h3>Secure Payments</h3>
          <p>
            Advanced encrypted payment systems ensuring complete privacy and transaction security.
          </p>
        </div>

        <div className="service-card">
          <div className="icon">↩️</div>
          <h3>30-Day Returns</h3>
          <p>
            Hassle-free return policy. If it’s not perfect, we’ll make it right.
          </p>
        </div>

        <div className="service-card">
          <div className="icon">📞</div>
          <h3>24/7 Concierge Support</h3>
          <p>
            Dedicated luxury advisors available anytime to assist with your needs.
          </p>
        </div>

      </div>
    </div>
  );
}
