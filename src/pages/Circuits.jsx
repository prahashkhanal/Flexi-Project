// src/pages/Circuits.jsx
import React, { useState, useEffect } from 'react';
import CircuitCard from "../components/CircuitCard";
import countryCodeMapping from "../countryCodeMapping";
import { getCircuitMap } from '../utils/imageMapper'; // Import the helper

function Circuits() {
    const [circuits, setCircuits] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const apiUrl = 'https://api.jolpi.ca/ergast/f1/current/circuits.json';

        fetch(apiUrl)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                return response.json();
            })
            .then(data => {
                const ergastCircuits = data.MRData.CircuitTable.Circuits;

                const formattedCircuits = ergastCircuits.map(circuit => {
                    const countryCode = countryCodeMapping[circuit.Location.country];
                    const flagUrl = countryCode ? `https://flagcdn.com/w40/${countryCode}.png` : null;

                    return {
                        circuitId: circuit.circuitId, // Crucial for image mapping
                        name: circuit.circuitName,
                        location: circuit.Location.locality,
                        country: circuit.Location.country,
                        flagUrl: flagUrl,
                        mapUrl: getCircuitMap(circuit.circuitId), // Get map here
                    };
                });

                setCircuits(formattedCircuits);
                setLoading(false);
            })
            .catch(error => {
                console.error("Could not fetch the circuit data:", error);
                setError("Failed to load circuit data. Please try again later. Check browser console for details.");
                setLoading(false);
            });
    }, []);

    return (
        <div className="rn365-page-wrapper"> {/* Apply page wrapper */}
            <main className="rn365-main-content-no-sidebar py-5"> {/* Apply main content styles */}
                <div className="rn365-content-area"> {/* Apply content area styles */}
                    <h1 className="section-title">F1 Circuits</h1>
                    <p className="lead" style={{ textAlign: 'center', marginBottom: '30px' }}>
                        Discover the iconic tracks that host the world's fastest races.
                    </p>
                    <div className="circuit-grid">
                        {loading ? (
                            <p>Loading circuits...</p>
                        ) : error ? (
                            <p style={{ color: 'red' }}>{error}</p>
                        ) : (
                            circuits.map((circuit) => (
                                <CircuitCard
                                    key={circuit.circuitId}
                                    circuitId={circuit.circuitId} // Pass ID for potential future use
                                    name={circuit.name}
                                    location={circuit.location}
                                    country={circuit.country}
                                    flagUrl={circuit.flagUrl}
                                    mapUrl={circuit.mapUrl} // Pass the generated map URL
                                />
                            ))
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}

export default Circuits;