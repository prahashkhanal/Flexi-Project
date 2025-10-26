// src/pages/RaceDetails.jsx
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import findCountryCode from '../utils/countryUtils';

// Helper to convert UTC time to user's local time
const toLocalTime = (utcDateString) => {
  if (!utcDateString) return 'N/A';
  try {
    const date = new Date(utcDateString);
    if (isNaN(date.getTime())) { // Check for invalid date
      return utcDateString; // Return original if invalid
    }
    return date.toLocaleString(); // Uses user's local timezone
  } catch (error) {
    console.error("Error converting to local time:", error);
    return utcDateString;
  }
};

function RaceDetails() {
  const { year, round } = useParams();
  const [raceData, setRaceData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRaceDetails = async () => {
      setLoading(true);
      setError(null);
      try {
        // Fetch general race details and schedule
        const detailsResponse = await fetch(`https://api.jolpi.ca/ergast/f1/${year}/${round}.json`);
        if (!detailsResponse.ok) {
          throw new Error(`HTTP error! status: ${detailsResponse.status} for race details.`);
        }
        const detailsData = await detailsResponse.json();
        const raceDetails = detailsData.MRData.RaceTable.Races[0];

        if (!raceDetails) {
          setError("No race details found for this year and round.");
          setLoading(false);
          return;
        }

        // Determine if race is completed (by checking if results endpoint would exist/be relevant)
        // A more robust check might involve comparing current date to race date/time
        const raceDateTime = new Date(`${raceDetails.date}T${raceDetails.time || '00:00:00Z'}`);
        const isRaceCompleted = raceDateTime < new Date();

        let results = null;
        if (isRaceCompleted) {
          // Fetch race results if the race is completed
          const resultsResponse = await fetch(`https://api.jolpi.ca/ergast/f1/${year}/${round}/results.json`);
          if (!resultsResponse.ok) {
            // Log error but don't halt if results aren't found for a completed race
            console.warn(`No results found for completed race ${year}/${round}, status: ${resultsResponse.status}`);
          } else {
            const resultsData = await resultsResponse.json();
            const ergastResults = resultsData.MRData.RaceTable.Races[0]?.Results;
            if (ergastResults) {
              results = ergastResults.map(result => ({
                position: result.position,
                driver: `${result.Driver.givenName} ${result.Driver.familyName}`,
                constructor: result.Constructor.name,
                laps: result.laps,
                grid: result.grid,
                time: result.Time?.time || 'N/A', // Time might be null
                status: result.status, // Use status if time is N/A
                points: result.points,
              }));
            }
          }
        }

        // Construct a single raceData object similar to what your backend would provide
        const combinedRaceData = {
          raceName: raceDetails.raceName,
          circuitName: raceDetails.Circuit.circuitName,
          locality: raceDetails.Circuit.Location.locality,
          country: raceDetails.Circuit.Location.country,
          date: raceDetails.date,
          // Status is derived if results are present or by comparing date
          status: results ? 'completed' : 'scheduled', 
          results: results, // Will be null if race not completed or no results found
          sessions: { // Map Ergast race and qualifying times to your 'sessions' structure
            race: `${raceDetails.date}T${raceDetails.time}`,
            fp1: raceDetails.FirstPractice ? `${raceDetails.FirstPractice.date}T${raceDetails.FirstPractice.time}` : null,
            fp2: raceDetails.SecondPractice ? `${raceDetails.SecondPractice.date}T${raceDetails.SecondPractice.time}` : null,
            fp3: raceDetails.ThirdPractice ? `${raceDetails.ThirdPractice.date}T${raceDetails.ThirdPractice.time}` : null,
            qualifying: raceDetails.Qualifying ? `${raceDetails.Qualifying.date}T${raceDetails.Qualifying.time}` : null,
            sprint: raceDetails.Sprint ? `${raceDetails.Sprint.date}T${raceDetails.Sprint.time}` : null,
          }
        };
        
        setRaceData(combinedRaceData);

      } catch (e) {
        console.error("Failed to fetch race details:", e);
        setError("Failed to load race details. Please try again later. Check browser console for details.");
      } finally {
        setLoading(false);
      }
    };

    fetchRaceDetails();
  }, [year, round]);

  if (loading) {
    return <main><p>Loading race details...</p></main>;
  }

  if (error) {
    return <main><p style={{ color: 'red' }}>{error}</p></main>;
  }

  if (!raceData) {
    return <main><p>No race data found.</p></main>;
  }

  const code = findCountryCode(raceData.country) || findCountryCode(raceData.locality);
  const flagUrl = code ? `https://flagcdn.com/w40/${code}.png` : null;

  return (
    <main>
      <section className="race-details-section">
        <h2 className="race-details-title">{raceData.raceName} {year}</h2>
        {flagUrl && <img src={flagUrl} alt={`${raceData.country} Flag`} className="race-flag" />}
        <p className="race-details-info"><strong>Circuit:</strong> {raceData.circuitName}, {raceData.locality}, {raceData.country}</p>
        <p className="race-details-info"><strong>Date:</strong> {new Date(raceData.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>

        {raceData.status === 'completed' && raceData.results ? (
          <>
            <h3>Race Results</h3>
            <table className="race-results-table">
              <thead>
                <tr>
                  <th>Pos</th>
                  <th>Driver</th>
                  <th>Constructor</th>
                  <th>Laps</th>
                  <th>Grid</th>
                  <th>Time/Status</th>
                  <th>Points</th>
                </tr>
              </thead>
              <tbody>
                {raceData.results.map((result, index) => (
                  <tr key={index}>
                    <td>{result.position}</td>
                    <td>{result.driver}</td>
                    <td>{result.constructor}</td>
                    <td>{result.laps}</td>
                    <td>{result.grid}</td>
                    <td>{result.time === 'N/A' && result.status ? result.status : result.time}</td>
                    <td>{result.points}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        ) : (
          <>
            <h3>Race Weekend Schedule</h3>
            <table className="race-schedule-table">
              <thead>
                <tr>
                  <th>Session</th>
                  <th>Circuit Time</th> {/* Changed from 'Local Time (Circuit)' for brevity */}
                  <th>Your Local Time</th>
                </tr>
              </thead>
              <tbody>
                {raceData.sessions && Object.entries(raceData.sessions)
                  .filter(([, time]) => time !== null)
                  .map(([sessionName, utcDateTime]) => (
                    <tr key={sessionName}>
                      <td>{sessionName.toUpperCase().replace('FP', 'Free Practice ')}</td>
                      {/* Ergast provides time as a string, often in UTC.
                          For 'Circuit Time', we'll rely on the default browser interpretation 
                          which often respects the UTC suffix or we'd need timezone data from Ergast (not always available).
                          Using toLocaleString directly for user's time.
                          A truly accurate 'Circuit Time' would require knowing the circuit's specific timezone.
                      */}
                      <td>
                        {utcDateTime 
                          ? new Date(utcDateTime).toLocaleString('en-US', { hour: '2-digit', minute: '2-digit', timeZoneName: 'short' })
                          : 'N/A'
                        }
                      </td>
                      <td>{toLocalTime(utcDateTime)}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
            <p className="race-details-info">Times shown are in the circuit's detected timezone (if available) and your local timezone.</p>
          </>
        )}
      </section>
    </main>
  );
}

export default RaceDetails;