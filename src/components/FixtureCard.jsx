// src/components/FixtureCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCalendarAlt, faFlag, faRoad, faArrowRight } from '@fortawesome/free-solid-svg-icons';

const FixtureCard = ({ round, raceName, circuitName, date, flagUrl, computedCode, year }) => {
    // Format the date for better display
    const formattedDate = date ? new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    }) : 'Date TBD'; // Handle cases where date might be missing

    // Build a path that matches the routes declared in App.jsx
    // App.jsx defines: <Route path="/races/:year/:round" element={<RaceDetails />} />
    const raceDetailPath = `/races/${year}/${round}`;

    return (
        <div className="fixture-card"> 
            <Link to={raceDetailPath}>
                <h3 className="race-name">
                    <FontAwesomeIcon icon={faFlag} className="card-icon" /> {raceName || 'Race Name TBD'} {/* Fallback for missing data */}
                </h3>
                <p className="round">Round {round || 'N/A'}</p>
                <p className="circuit-name">
                    <FontAwesomeIcon icon={faRoad} className="card-icon" /> {circuitName || 'Circuit Name TBD'}
                    {/* Render flag only if flagUrl is valid */}
                    {flagUrl && (
                        <img
                            src={flagUrl}
                            alt={`${circuitName || 'Country'} flag`}
                            className="country-flag-icon"
                            onError={(e) => {
                                // Try a second CDN size/path before hiding
                                if (computedCode) {
                                    const fallback = `https://flagcdn.com/48x36/${computedCode.toLowerCase()}.png`;
                                    if (e.target.src !== fallback) {
                                        e.target.src = fallback;
                                        return;
                                    }
                                }
                                e.target.style.display = 'none';
                            }}
                        />
                    )}
                </p>
                <p className="race-date">
                    <FontAwesomeIcon icon={faCalendarAlt} className="card-icon" /> {formattedDate}
                </p>
                
                <span className="rn365-read-more">
                    View Details <FontAwesomeIcon icon={faArrowRight} />
                </span>
            </Link>
        </div>
    );
};

export default FixtureCard;