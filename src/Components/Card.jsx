import { FiArrowRight, FiCrosshair } from "react-icons/fi";

function Card({ profile, isActive, onSelect }) {
  return (
    <button
      className={`profile-card ${isActive ? "active" : ""}`}
      onClick={onSelect}
      style={{ "--accent": profile.accent }}
      type="button"
    >
      <span className="card-status">
        <FiCrosshair aria-hidden="true" />
        {profile.category}
      </span>

      <div className="card-image">
        <img src={profile.image} alt={profile.name} />
      </div>

      <div className="card-copy">
        <p>{profile.type}</p>
        <h3>{profile.name}</h3>
        <span>{profile.signal}</span>
      </div>

      <span className="card-action">
        Inspect
        <FiArrowRight aria-hidden="true" />
      </span>
    </button>
  );
}

export default Card;

