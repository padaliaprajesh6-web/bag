export default function Footer() {
  return (
    <footer className="footer-container">
      
      <div className="footer-grid">

        {/* About Section */}
        <div className="footer-section">
          <h3>LuxuryBags</h3>
          <p>
            Curating the finest branded bags from the world’s top designers. 
            Experience elegance, exclusivity, and premium service.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li onClick={() => window.scrollTo(0,0)}>Home</li>
            <li onClick={() => window.scrollTo(0, document.getElementById("bags")?.offsetTop)}>Bags</li>
            <li onClick={() => window.scrollTo(0, document.getElementById("services")?.offsetTop)}>Services</li>
            <li onClick={() => window.scrollTo(0, document.getElementById("contact")?.offsetTop)}>Contact</li>
          </ul>
        </div>

        {/* Social Media */}
        <div className="footer-section">
          <h3>Follow Us</h3>
          <div className="social-buttons">
            <button onClick={() => alert("Instagram link not set")}>Instagram</button>
            <button onClick={() => alert("Facebook link not set")}>Facebook</button>
            <button onClick={() => alert("Twitter link not set")}>Twitter</button>
          </div>
        </div>

        {/* Newsletter */}
        <div className="footer-section">
          <h3>Stay Updated</h3>
          <p>Subscribe to our exclusive newsletter.</p>
          <input type="email" placeholder="Enter your email" />
          <button onClick={() => alert("Subscribed!")}>Subscribe</button>
        </div>

      </div>

      <p className="footer-bottom">
        © 2026 LuxuryBags. All rights reserved.
      </p>

    </footer>
  );
}
