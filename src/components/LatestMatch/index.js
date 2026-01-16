// src/components/LatestMatch/index.js
import './index.css'

const LatestMatch = props => {
  const {latestMatchDetails} = props
  const {
    umpires,
    result,
    manOfTheMatch,
    date,
    venue,
    competingTeam,
    competingTeamLogo,
    firstInnings,
    secondInnings,
  } = latestMatchDetails

  return (
    <div className="latest-match-container">
      <p className="latest-match-heading">Latest Matches</p>
      <div className="latest-match-card">
        <div className="team-info">
          <p>{competingTeam}</p>
          <p>{date}</p>
          <p>{venue}</p>
          <p>{result}</p>
        </div>
        <img
          src={competingTeamLogo}
          alt={`latest match ${competingTeam}`}
          className="latest-team-logo"
        />
        <div className="innings-details">
          <p>{firstInnings}</p>
          <p>{secondInnings}</p>
          <p>{manOfTheMatch}</p>
          <p>{umpires}</p>
        </div>
      </div>
    </div>
  )
}

export default LatestMatch
