// src/pages/Records.jsx
import React, { useState, useEffect } from 'react';

function Records() {
  const [currentSeasonFastestLapHolder, setCurrentSeasonFastestLapHolder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const currentYear = new Date().getFullYear();

  // Static All-Time Records
  const allTimeRecords = {
    driverChampionships: [
      { name: "Michael Schumacher", count: 7 },
      { name: "Lewis Hamilton", count: 7 },
      { name: "Juan Manuel Fangio", count: 5 },
      { name: "Alain Prost", count: 4 },
      { name: "Sebastian Vettel", count: 4 },
    ],
    constructorChampionships: [
      { name: "Ferrari", count: 16 },
      { name: "Williams", count: 9 },
      { name: "McLaren", count: 8 },
      { name: "Mercedes", count: 8 },
      { name: "Red Bull", count: 6 },
    ],
    mostRaceWins: [
      { name: "Lewis Hamilton", count: 103 },
      { name: "Michael Schumacher", count: 91 },
      { name: "Max Verstappen", count: 61 }, // Update manually as seasons progress
      { name: "Sebastian Vettel", count: 53 },
      { name: "Alain Prost", count: 51 },
    ],
    // Add more static records as desired
  };

  useEffect(() => {
    const fetchDynamicRecords = async () => {
      setLoading(true);
      setError(null);
      try {
        // Example: Get results from the most recent completed race of the current year
        // This is a simple dynamic record to demonstrate API use
        const response = await fetch(`https://api.jolpi.ca/ergast/f1/${currentYear}/last/results.json`);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        const raceResults = data.MRData.RaceTable.Races[0]?.Results;
        
        if (raceResults) {
          // Find the driver with the fastest lap in the last race
          const fastestLapResult = raceResults.find(r => r.FastestLap);
          if (fastestLapResult) {
            setCurrentSeasonFastestLapHolder({
              driverName: `${fastestLapResult.Driver.givenName} ${fastestLapResult.Driver.familyName}`,
              lapTime: fastestLapResult.FastestLap.Time.time,
              raceName: data.MRData.RaceTable.Races[0].raceName,
              round: data.MRData.RaceTable.Races[0].round
            });
          }
        }
        setLoading(false);
      } catch (e) {
        console.error("Could not fetch dynamic record data:", e);
        setError("Failed to load some dynamic record data.");
        setLoading(false);
      }
    };

    fetchDynamicRecords();
  }, [currentYear]);

  return (
    <main className="records-page-container">
      <h1>All-Time F1 Records</h1>

      <section className="records-section static-records grid-records">
        <div className="record-column">
          <h3>Most Driver Championships</h3>
          <ol className="record-list">
            {allTimeRecords.driverChampionships.map((record, index) => (
              <li key={index} className="record-item">
                <span className="record-name">{record.name}</span>
                <span className="record-count">{record.count}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="record-column">
          <h3>Most Constructor Championships</h3>
          <ol className="record-list">
            {allTimeRecords.constructorChampionships.map((record, index) => (
              <li key={index} className="record-item">
                <span className="record-name">{record.name}</span>
                <span className="record-count">{record.count}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="record-column">
          <h3>Most Grand Prix Wins</h3>
          <ol className="record-list">
            {allTimeRecords.mostRaceWins.map((record, index) => (
              <li key={index} className="record-item">
                <span className="record-name">{record.name}</span>
                <span className="record-count">{record.count}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="records-section dynamic-records">
        <h2>Current Season Highlights ({currentYear})</h2>
        {loading ? (
          <p>Loading current season highlights...</p>
        ) : error ? (
          <p style={{ color: 'red' }}>{error}</p>
        ) : (
          <>
            {currentSeasonFastestLapHolder ? (
              <div className="record-highlight">
                <h3>Last Race Fastest Lap</h3>
                <p>
                  Driver: <strong>{currentSeasonFastestLapHolder.driverName}</strong><br />
                  Lap Time: <strong>{currentSeasonFastestLapHolder.lapTime}</strong><br />
                  Race: {currentSeasonFastestLapHolder.raceName} (Round {currentSeasonFastestLapHolder.round})
                </p>
              </div>
            ) : (
              <p>No fastest lap data available for the last race of {currentYear} yet.</p>
            )}
          </>
        )}
      </section>
    </main>
  );
}

export default Records;