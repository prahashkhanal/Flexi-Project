import "./DriverCard.css"; // optional styling
import { getConstructorLogo } from "../utils/imageMapper";

function DriverCard({ name, team, points, image }) {
  // getConstructorLogo normalizes the team/constructor id and returns a local asset or default placeholder
  const logoSrc = getConstructorLogo(team);

  return (
    <div className="driver-card">
      <img src={image} alt={name} />
      <h3>{name}</h3>
      <div className="driver-team">
        {logoSrc ? (
          <img className="constructor-logo" src={logoSrc} alt={team} />
        ) : (
          <p><strong>Team:</strong> {team}</p>
        )}
      </div>
      <p><strong>Points:</strong> {points}</p>
    </div>
  );
}

export default DriverCard;
