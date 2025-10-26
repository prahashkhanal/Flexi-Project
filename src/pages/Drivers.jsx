import React, { useState, useEffect } from 'react';
import DriverCard from "../components/DriverCard";
import driverImages from "../driverImages";

function Drivers() {
  const [drivers, setDrivers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Direct API URL to Jolpi.ca for current driver standings
    const apiUrl = 'https://api.jolpi.ca/ergast/f1/current/driverStandings.json';
    
    fetch(apiUrl)
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        // Ergast API structure: MRData.StandingsTable.StandingsLists[0].DriverStandings
        const ergastDrivers = data.MRData.StandingsTable.StandingsLists[0]?.DriverStandings;

        if (ergastDrivers) {
          const formattedDrivers = ergastDrivers.map(driver => ({
            // Ergast driver object has details nested under 'Driver' and 'Constructors'
            name: `${driver.Driver.givenName} ${driver.Driver.familyName}`,
            team: driver.Constructors[0]?.name || 'N/A', // A driver can be associated with multiple constructors in Ergast data, pick the first
            points: driver.points,
            // You can add more properties from 'driver.Driver' if your card uses them, e.g., driver.Driver.nationality
          })).map(d => {
            // Apply name-based overrides for drivers that should appear under different teams in the UI
            // Group certain drivers under RB F1 (use RB F1 alias so local assets match)
            if (d.name === 'Yuki Tsunoda') return { ...d, team: 'Red Bull' };
            if (d.name === 'Liam Lawson') return { ...d, team: 'RB F1' };
            if (d.name === 'Isak Hadjar') return { ...d, team: 'RB F1' };
            return d;
          });
          // Normalize team names and collapse aliases so drivers are grouped correctly
          const aliasMap = {
            // Map official Red Bull variants to the Red Bull team label
            'red bull racing': 'Red Bull',
            'red bull': 'Red Bull',
            'red_bull': 'Red Bull',
            // Keep RB / Racing Bulls aliases mapped to the separate RB F1 team
            'rb f1 team': 'RB F1',
            'rb f1': 'RB F1',
            'rb': 'RB F1',
            'racing bulls': 'RB F1',
            'racing_bulls': 'RB F1'
          };

          const normalizedDrivers = formattedDrivers.map(d => {
            const raw = (d.team || '').toString();
            const key = raw.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
            const mapped = aliasMap[key] || d.team;
            return { ...d, team: mapped };
          });

          setDrivers(normalizedDrivers);
        } else {
          setDrivers([]); // No drivers data found
        }
        setLoading(false);
      })
      .catch(error => {
        console.error("Could not fetch the driver data:", error);
        setError("Failed to load driver data. Please try again later. Check browser console for details.");
        setLoading(false);
      });
  }, []);

  const filteredDrivers = drivers.filter(driver =>
    driver.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    driver.team.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <main>
      <h2>Drivers</h2>
      <input
        type="text"
        placeholder="Search drivers by name or team..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ padding: '8px', width: '300px', marginBottom: '20px' }}
      />
      <div className="drivers-by-team">
        {loading ? (
          <p>Loading drivers...</p>
        ) : error ? (
          <p style={{ color: 'red' }}>{error}</p>
        ) : (
          // Group drivers by team
          Object.entries(filteredDrivers.reduce((acc, d) => {
            acc[d.team] = acc[d.team] || [];
            acc[d.team].push(d);
            return acc;
          }, {})).map(([team, drivers]) => (
            <div className="team-block" key={team}>
              <h3 className="team-name">{team}</h3>
              <div className="team-drivers-grid">
                {drivers.map((driver, idx) => (
                  <DriverCard
                    key={driver.name || idx}
                    name={driver.name}
                    team={driver.team}
                    points={driver.points}
                    image={driverImages[driver.name] || "https://via.placeholder.com/150"}
                  />
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </main>
  );
}

export default Drivers;