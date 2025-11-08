import './index.css'

const MatchCard = props => {
  const {eachMatch} = props
  const {competingTeam, competingTeamLogo, result, matchStatus} = eachMatch

  const lostOrWin = matchStatus === 'Lost' ? 'lost' : 'win'

  return (
    <li className="match-card-container">
      <img
        src={competingTeamLogo}
        alt={`competing team ${competingTeam}`}
        className="competing-logo-image"
      />
      <p className="competing-team-heading">{competingTeam}</p>
      <p className="result-text">{result}</p>
      <p className={`match-status ${lostOrWin}`}>{matchStatus}</p>
    </li>
  )
}

export default MatchCard
