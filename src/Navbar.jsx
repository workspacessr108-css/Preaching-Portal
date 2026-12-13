
import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        <h2>Krishna Community</h2>
        <span>Connect • Learn • Grow</span>
      </div>

      <div className="nav-links">
        <a href="#">Home</a>
        <a href="#">About</a>
        <a href="#">Programs</a>
        <a href="#">Resources</a>
        <a href="#">Contact</a>
      </div>

      <button className="join-btn">
        Join Our Community
      </button>

    </nav>
  );
}

export default Navbar;