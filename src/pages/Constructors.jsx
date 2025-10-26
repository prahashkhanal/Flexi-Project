// src/pages/Constructors.jsx
import React, { useState, useEffect } from 'react';
import ConstructorCard from "../components/ConstructorCard";
import { getConstructorLogo } from '../utils/imageMapper'; // Import the helper

function Constructors() {
    const [constructors, setConstructors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const apiUrl = 'https://api.jolpi.ca/ergast/f1/current/constructorStandings.json';

        fetch(apiUrl)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                return response.json();
            })
            .then(data => {
                const ergastConstructors = data.MRData.StandingsTable.StandingsLists[0]?.ConstructorStandings;

                if (ergastConstructors) {
                    const formattedConstructors = ergastConstructors.map(cs => ({
                        // cs (ConstructorStanding) contains Constructor object
                        constructorId: cs.Constructor.constructorId, // Crucial for image mapping
                        name: cs.Constructor.name,
                        nationality: cs.Constructor.nationality,
                        points: cs.points,
                        position: cs.position,
                        wins: cs.wins,
                        logoUrl: getConstructorLogo(cs.Constructor.constructorId), // Get logo here
                    }));
                    setConstructors(formattedConstructors);
                } else {
                    setConstructors([]);
                }
                setLoading(false);
            })
            .catch(error => {
                console.error("Could not fetch the constructor data:", error);
                setError("Failed to load constructor data. Please try again later. Check browser console for details.");
                setLoading(false);
            });
    }, []);

    return (
        <div className="rn365-page-wrapper"> {/* Apply page wrapper */}
            <main className="rn365-main-content-no-sidebar py-5"> {/* Apply main content styles */}
                <div className="rn365-content-area"> {/* Apply content area styles */}
                    <h1 className="section-title">F1 Constructors</h1>
                    <p className="lead" style={{ textAlign: 'center', marginBottom: '30px' }}>
                        Explore the teams that make Formula 1 the pinnacle of motorsport.
                    </p>
                    <div className="constructor-grid">
                        {loading ? (
                            <p>Loading constructors...</p>
                        ) : error ? (
                            <p style={{ color: 'red' }}>{error}</p>
                        ) : (
                            constructors.map((constructor) => (
                                <ConstructorCard
                                    key={constructor.constructorId}
                                    constructorId={constructor.constructorId} // Pass ID for potential future use
                                    name={constructor.name}
                                    nationality={constructor.nationality}
                                    points={constructor.points}
                                    position={constructor.position}
                                    wins={constructor.wins}
                                    logoUrl={constructor.logoUrl} // Pass the generated logo URL
                                />
                            ))
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}

export default Constructors;