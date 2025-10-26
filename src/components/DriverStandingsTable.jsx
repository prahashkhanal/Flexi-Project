import React from 'react';

function DriverStandingsTable({ standingsData }) {
  return (
    <div className="standings-table">
      <h3>Driver Standings</h3>
      <table>
        <thead>
          <tr>
            <th>Position</th>
            <th>Driver</th>
            <th>Nationality</th> {/* Added Nationality column */}
            <th>Team</th> {/* Added Team column */}
            <th>Wins</th> {/* Added Wins column */}
            <th>Points</th>
          </tr>
        </thead>
        <tbody>
          {standingsData.map((item) => ( // Removed index as key, will use position or driver name
            <tr key={item.driverName}> {/* Using driverName as key for better practice */}
              <td>{item.position}</td> {/* Using item.position directly */}
              <td>{item.driverName}</td> {/* Changed from item.name to item.driverName */}
              <td>{item.driverNationality}</td> {/* Display Nationality */}
              <td>{item.constructorName}</td> {/* Display Team (Constructor) */}
              <td>{item.wins}</td> {/* Display Wins */}
              <td>{item.points}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DriverStandingsTable;