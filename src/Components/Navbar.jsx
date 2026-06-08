import { FiGrid, FiRadio } from "react-icons/fi";

function Navbar({ profileCount }) {
  return (
    <header className="navbar">
      <a className="brand" href="#top" aria-label="Terranova tactical home">
        <span>
          <FiRadio aria-hidden="true" />
        </span>
        <strong>Terranova</strong>
      </a>

      <nav aria-label="Primary navigation">
        <a href="#profiles">Profiles</a>
        <a href="#details">Details</a>
        <a href="#sources">Sources</a>
      </nav>

      <div className="nav-badge">
        <FiGrid aria-hidden="true" />
        <span>{profileCount} Profiles</span>
      </div>
    </header>
  );
}

export default Navbar;
