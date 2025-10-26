// src/pages/DriverDetails.jsx
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

function DriverDetails() {
    const { driverId } = useParams();
    const [driver, setDriver] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchDriverDetails = async () => {
            try {
                setLoading(true);
                // Ergast API for driver details
                const response = await axios.get(`https://ergast.com/api/f1/drivers/${driverId}.json`);
                const driverData = response.data.MRData.DriverTable.Drivers[0];

                if (driverData) {
                    setDriver(driverData);
                } else {
                    setError('Driver not found.');
                }
            } catch (err) {
                console.error("Error fetching driver details:", err);
                setError('Failed to fetch driver details. Please try again later.');
            } finally {
                setLoading(false);
            }
        };

        fetchDriverDetails();
    }, [driverId]);

    if (loading) {
        return <section><h2>Loading Driver Details...</h2></section>;
    }

    if (error) {
        return <section><h2>Error: {error}</h2></section>;
    }

    if (!driver) {
        return <section><h2>Driver information not available.</h2></section>;
    }

    return (
        <section className="driver-details-section">
            <h1>{driver.givenName} {driver.familyName}</h1>
            <p><strong>Driver ID:</strong> {driver.driverId}</p>
            <p><strong>Nationality:</strong> {driver.nationality}</p>
            <p><strong>Date of Birth:</strong> {driver.dateOfBirth}</p>
            {driver.url && <p><a href={driver.url} target="_blank" rel="noopener noreferrer">Wikipedia Link</a></p>}
            {/* You can add more details here, like their stats if available, or just general info */}
            <p>Further details would require more complex API calls (e.g., race wins, championship years), or manual data addition.</p>
        </section>
    );
}

export default DriverDetails;