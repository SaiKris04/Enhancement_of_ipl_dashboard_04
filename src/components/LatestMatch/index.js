import './index.css'

const LatestMatch = props => {
  const {latestMatchDetails} = props

  return (
    <div className="latest-matches-container">
      <div className="left-side-details">
        <p className="competing-heading">{latestMatchDetails.competing_team}</p>
        <p className="date">{latestMatchDetails.date}</p>
        <p className="result">{latestMatchDetails.venue}</p>
        <p className="result">{latestMatchDetails.result}</p>
      </div>
      <img
        src={latestMatchDetails.competing_team_logo}
        alt={`latest match ${latestMatchDetails.competing_team}`}
        className="competing-image"
      />
      <div className="right-side-details">
        <p className="right-side-headings">First Innings</p>
        <p className="right-side-answers">{latestMatchDetails.first_innings}</p>
        <p className="right-side-headings">Second Innings</p>
        <p className="right-side-answers">
          {latestMatchDetails.second_innings}
        </p>
        <p className="man-of-the-match">Man Of The Match</p>
        <p className="right-side-answers">
          {latestMatchDetails.man_of_the_match}
        </p>
        <p className="right-side-headings">Umpires</p>
        <p className="right-side-answers">{latestMatchDetails.umpires}</p>
      </div>
    </div>
  )
}

export default LatestMatch
