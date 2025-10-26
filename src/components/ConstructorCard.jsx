// src/components/ConstructorCard.jsx
import React from 'react';
// import { Link } from 'react-router-dom'; // Uncomment if you plan to add detail links

function ConstructorCard({ name, nationality, points, position, wins, logoUrl }) {
    return (
        <div className="constructor-card">
            {/* Display the constructor logo */}
            {logoUrl && (
                <img src={logoUrl} alt={`${name} logo`} className="constructor-logo-img" />
            )}
            <h3>{name}</h3>
            {position !== undefined && <p><strong>Position:</strong> {position}</p>}
            <p><strong>Nationality:</strong> {nationality}</p>
            <p><strong>Points:</strong> {points}</p>
            {wins !== undefined && <p><strong>Wins:</strong> {wins}</p>}
            {/* You can add a Link to a more detailed constructor page if you have one */}
            {/* <Link to={`/constructors/${constructorId}`} className="rn365-read-more">
                View Team <i className="fa-solid fa-arrow-right"></i>
            </Link> */}
        </div>
    );
}

export default ConstructorCard;