import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">LuxuryBags</h2>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/bags">Bags</Link>
        <Link to="/services">Services</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/cart">Cart</Link>
      </div>
      <input type="text" placeholder="Search..." className="search" />
    </nav>
  );
}