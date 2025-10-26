// src/pages/ConstructorDetails.jsx
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

function ConstructorDetails() {
    const { constructorId } = useParams();
    const [constructorData, setConstructorData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchConstructorDetails = async () => {
            try {
                setLoading(true);
                const response = await axios.get(`https://ergast.com/api/f1/constructors/${constructorId}.json`);
                const teamData = response.data.MRData.ConstructorTable.Constructors[0];

                if (teamData) {
                    setConstructorData(teamData);
                } else {
                    setError('Constructor not found.');
                }
            } catch (err) {
                console.error("Error fetching constructor details:", err);
                setError('Failed to fetch constructor details. Please try again later.');
            } finally {
                setLoading(false);
            }
        };

        fetchConstructorDetails();
    }, [constructorId]);

    if (loading) {
        return <section><h2>Loading Constructor Details...</h2></section>;
    }

    if (error) {
        return <section><h2>Error: {error}</h2></section>;
    }

    if (!constructorData) {
        return <section><h2>Constructor information not available.</h2></section>;
    }

    return (
        <section className="constructor-details-section">
            <h1>{constructorData.name}</h1>
            <p><strong>Nationality:</strong> {constructorData.nationality}</p>
            {constructorData.url && <p><a href={constructorData.url} target="_blank" rel="noopener noreferrer">Wikipedia Link</a></p>}
            {/* Add more details or styling as needed */}
        </section>
    );
}

export default ConstructorDetails;