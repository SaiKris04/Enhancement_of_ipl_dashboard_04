import {Component} from 'react'
import Loader from 'react-loader-spinner'
import LatestMatch from '../LatestMatch'
import MatchCard from '../MatchCard'
import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'
import './index.css'

const teamBackgroundColors = {
  RCB: 'linear-gradient(to right, #a4261d, #d91c1f)',
  KKR: 'linear-gradient(to right, #5755a7, #13418b)',
  MI: 'linear-gradient(to right, #4f5db0, #0f172a)',
  CSK: 'linear-gradient(to right, #f7db00, #da237b)',
  SH: 'linear-gradient(to right, #f26d22, #13418b)',
  KXP: 'linear-gradient(to bottom, #d91c1f, #a4261d)',
  RR: 'linear-gradient(to bottom, #13418b, #da237b)',
  DC: 'linear-gradient(to bottom, #13418b, #4f5db0)',
}

class TeamMatches extends Component {
  state = {
    teamCardsData: {},
    isLoading: true,
  }

  componentDidMount = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params

    const response = await fetch(`https://apis.ccbp.in/ipl/${id}`)
    const data = await response.json()

    const updatedData = {
      teamBannerUrl: data.team_banner_url,
      latestMatchDetails: data.latest_match_details,
      recentMatches: data.recent_matches.map(eachMatch => ({
        umpires: eachMatch.umpires,
        result: eachMatch.result,
        manOfTheMatch: eachMatch.man_of_the_match,
        id: eachMatch.id,
        date: eachMatch.date,
        venue: eachMatch.venue,
        competingTeam: eachMatch.competing_team,
        competingTeamLogo: eachMatch.competing_team_logo,
        firstInnings: eachMatch.first_innings,
        secondInnings: eachMatch.second_innings,
        matchStatus: eachMatch.match_status,
      })),
    }

    this.setState({teamCardsData: updatedData, isLoading: false})
  }

  renderTeamMatches = () => {
    const {teamCardsData} = this.state
    const {teamBannerUrl, latestMatchDetails, recentMatches} = teamCardsData

    return (
      <div className="team-matches-section-1">
        <img
          src={teamBannerUrl}
          alt="team banner"
          className="team-banner-image"
        />
        <h1 className="latest-matches-heading">Latest Matches</h1>
        <LatestMatch
          key={latestMatchDetails.id}
          latestMatchDetails={latestMatchDetails}
        />
        <ul className="match-card-section">
          {recentMatches.map(eachMatch => (
            <MatchCard key={eachMatch.id} eachMatch={eachMatch} />
          ))}
        </ul>
      </div>
    )
  }

  render() {
    const {isLoading} = this.state

    const {match} = this.props
    const {params} = match
    const {id} = params

    const backgroundStyle =
      id in teamBackgroundColors ? teamBackgroundColors[id] : '#ffffff33'

    return (
      <div
        className="team-matches-section"
        style={{backgroundImage: backgroundStyle}}
      >
        {isLoading ? (
          <div testid="loader" className="loader-spin">
            <Loader type="Oval" color="blue" height={50} width={50} />
          </div>
        ) : (
          this.renderTeamMatches()
        )}
      </div>
    )
  }
}

export default TeamMatches
