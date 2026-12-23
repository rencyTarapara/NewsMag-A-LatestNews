
const Navbar = ({ setCategory, category }) => {
  const categories = [
    "general",
    "technology",
    "business",
    "health",
    "science",
    "sports",
    "entertainment",
  ];

  return (
    <header className="navbar">
      <div className="navbar-container">
        <a href="#" className="brand">
          <span className="brand-icon">N</span>
          News<span>Mag</span>
        </a>

        <nav className="nav-links">
          {categories.map((item) => (
            <button
              key={item}
              className={`nav-link ${
                category === item ? "active" : ""
              }`}
              onClick={() => setCategory(item)}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
