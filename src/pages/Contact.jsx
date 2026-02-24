export default function Contact() {
  return (
    <div className="contact-container">
      <h1 className="contact-title">Contact Our Concierge</h1>
      <p className="contact-subtitle">
        Our luxury advisors are here to assist you anytime.
      </p>

      <div className="contact-grid">

        {/* Contact Form */}
        <div className="contact-form">
          <h2>Send Us a Message</h2>

          <input type="text" placeholder="Full Name" />
          <input type="email" placeholder="Email Address" />
          <textarea placeholder="Your Message" rows="5"></textarea>

          <button className="contact-btn">Send Message</button>
        </div>

        {/* Contact Info + Map */}
        <div className="contact-info">
          <h2>Our Office</h2>
          <p><strong>Email:</strong> support@luxurybags.com</p>
          <p><strong>Phone:</strong> +91 123 456 7890</p>
          <p><strong>Address:</strong> Mumbai, India</p>

          <div className="map-container">
            <iframe
              title="LuxuryBags Location"
              src="https://www.google.com/maps?q=Mumbai,India&output=embed"
              width="100%"
              height="250"
              style={{ border: 0, borderRadius: "15px" }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>

      </div>
    </div>
  );
}
