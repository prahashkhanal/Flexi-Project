// src/pages/Standings.jsx
import React, { useState, useEffect } from 'react';
import DriverStandingsTable from "../components/DriverStandingsTable";
import ConstructorStandingsTable from "../components/ConstructorStandingsTable";

function Standings() {
  const currentYear = new Date().getFullYear();
  // State to hold the selected year, defaulting to the current year
  const [selectedYear, setSelectedYear] = useState(currentYear); 
  const [driverStandings, setDriverStandings] = useState([]);
  const [constructorStandings, setConstructorStandings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStandings = async () => {
      setLoading(true);
      setError(null);
      try {
        // API URLs now include the selectedYear
        const driverStandingsApiUrl = `https://api.jolpi.ca/ergast/f1/${selectedYear}/driverStandings.json`;
        const constructorStandingsApiUrl = `https://api.jolpi.ca/ergast/f1/${selectedYear}/constructorStandings.json`;

        const [driverResponse, constructorResponse] = await Promise.all([
          fetch(driverStandingsApiUrl),
          fetch(constructorStandingsApiUrl)
        ]);

        if (!driverResponse.ok || !constructorResponse.ok) {
          throw new Error("Failed to fetch one or more standings APIs.");
        }

        const driverData = await driverResponse.json();
        const constructorData = await constructorResponse.json();

        // --- Driver Standings Parsing ---
        const ergastDriverStandings = driverData.MRData.StandingsTable.StandingsLists[0]?.DriverStandings;
        if (ergastDriverStandings) {
          const formattedDriverStandings = ergastDriverStandings.map(s => ({
            position: s.position,
            points: s.points,
            wins: s.wins,
            driverName: `${s.Driver.givenName} ${s.Driver.familyName}`,
            driverNationality: s.Driver.nationality,
            constructorName: s.Constructors[0]?.name || 'N/A',
          }));
          setDriverStandings(formattedDriverStandings);
        } else {
          setDriverStandings([]);
        }

        // --- Constructor Standings Parsing ---
        const ergastConstructorStandings = constructorData.MRData.StandingsTable.StandingsLists[0]?.ConstructorStandings;
        if (ergastConstructorStandings) {
          const formattedConstructorStandings = ergastConstructorStandings.map(s => ({
            position: s.position,
            points: s.points,
            wins: s.wins,
            constructorName: s.Constructor.name,
            constructorNationality: s.Constructor.nationality,
          }));
          setConstructorStandings(formattedConstructorStandings);
        } else {
          setConstructorStandings([]);
        }
        
        setLoading(false);
      } catch (e) {
        console.error("Could not fetch standings data:", e);
        setError(`Failed to load standings data for ${selectedYear}. Please try again later. Check browser console for details.`);
        setLoading(false);
      }
    };

    fetchStandings();
  }, [selectedYear]); // Re-fetch data when selectedYear changes

  // Function to generate years for the dropdown
  const getYears = () => {
    const years = [];
    // Ergast F1 data goes back to 1950
    for (let year = currentYear; year >= 1950; year--) {
      years.push(year);
    }
    return years;
  };

  return (
    <main>
      <h1>Standings</h1>
      <div style={{ marginBottom: '20px' }}>
        <label htmlFor="year-select" style={{ marginRight: '10px' }}>Select Year:</label>
        <select 
          id="year-select" 
          value={selectedYear} 
          onChange={(e) => setSelectedYear(e.target.value)}
          style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
        >
          {getYears().map(year => (
            <option key={year} value={year}>{year}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <p>Loading standings for {selectedYear}...</p>
      ) : error ? (
        <p style={{ color: 'red' }}>{error}</p>
      ) : (
        <>
          <DriverStandingsTable standingsData={driverStandings} />
          <hr style={{ margin: '40px 0' }} />
          <ConstructorStandingsTable standingsData={constructorStandings} />
        </>
      )}
    </main>
  );
}

export default Standings;