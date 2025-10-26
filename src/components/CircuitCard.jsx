// src/components/CircuitCard.jsx
import React from 'react';
// import { Link } from 'react-router-dom'; // Uncomment if you plan to add detail links

function CircuitCard({ name, location, country, flagUrl, mapUrl }) {
    return (
        <div className="circuit-card">
            {/* Display the circuit map */}
            {mapUrl && (
                <img src={mapUrl} alt={`${name} circuit map`} className="circuit-map-img" />
            )}
            <h3>{name}</h3>
            <p>
                {location}, {country}
                {/* Display the country flag if available */}
                {flagUrl && (
                    <img src={flagUrl} alt={`${country} flag`} className="country-flag-icon" />
                )}
            </p>
            {/* You can add a Link to more details or an official page if desired */}
            {/* Example:
            <a href={`https://www.formula1.com/en/circuits/${circuitId}.html`} target="_blank" rel="noopener noreferrer" className="rn365-read-more">
                Learn More <i className="fa-solid fa-arrow-right"></i>
            </a>
            */}
        </div>
    );
}

export default CircuitCard;