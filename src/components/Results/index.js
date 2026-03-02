import {Link, useHistory, useLocation} from 'react-router-dom'
import Cookies from 'js-cookie'

const Results = () => {
  const history = useHistory()
  const location = useLocation()

  // data from assessment
  const score = location.state?.score || 0
  const timeTaken = location.state?.timeTaken || '00:10:00'
  const isTimeUp = location.state?.isTimeUp || false

  const logout = () => {
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  const onClickReattempt = () => {
    history.replace('/assessment')
  }

  return (
    <div>
      {/* HEADER */}
      <header>
        <Link to="/">
          <img src="/logo.png" alt="website logo" />
        </Link>
        <button onClick={logout}>Logout</button>
      </header>

      {/* TIME UP VIEW */}
      {isTimeUp ? (
        <div>
          <img
            src="https://assets.ccbp.in/frontend/react-js/assessment-time-up-img.png"
            alt="time up"
          />
          <h1>Time is up!</h1>
          <p>You did not complete the assessment within the time</p>
          <p>Your score</p>
          <p>{score}</p>
        </div>
      ) : (
        /* SUCCESS VIEW */
        <div>
          <img
            src="https://assets.ccbp.in/frontend/react-js/submit-img.png"
            alt="submit"
          />

          <h1>Congrats! You completed the assessment</h1>

          <p>Time Taken</p>
          <p>{timeTaken}</p>

          <p>Your score</p>
          <p>{score}</p>
        </div>
      )}

      <button onClick={onClickReattempt}>Reattempt</button>
    </div>
  )
}

export default Results