import React from 'react';

function ConstructorStandingsTable({ standingsData }) {
  return (
    <div className="standings-table">
      <h3>Constructor Standings</h3>
      <table>
        <thead>
          <tr>
            <th>Position</th>
            <th>Constructor</th>
            <th>Nationality</th> {/* Added Nationality column */}
            <th>Wins</th> {/* Added Wins column */}
            <th>Points</th>
          </tr>
        </thead>
        <tbody>
          {standingsData.map((item) => ( // Removed index as key, will use position or constructor name
            <tr key={item.constructorName}> {/* Using constructorName as key for better practice */}
              <td>{item.position}</td> {/* Using item.position directly */}
              <td>{item.constructorName}</td> {/* Changed from item.name to item.constructorName */}
              <td>{item.constructorNationality}</td> {/* Display Nationality */}
              <td>{item.wins}</td> {/* Display Wins */}
              <td>{item.points}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ConstructorStandingsTable;