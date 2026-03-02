import {Link, useHistory} from 'react-router-dom'
import Cookies from 'js-cookie'

const Home = () => {
  const history = useHistory()

  const logout = () => {
    Cookies.remove('jwt_token')
    history.replace('/login')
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

      {/* TITLE */}
      <h1>Instructions</h1>

      {/* ASSESSMENT IMAGE */}
      <img
        src="https://assets.ccbp.in/frontend/react-js/assessment-img.png"
        alt="assessment"
      />

      {/* INSTRUCTIONS LIST */}
      <ol>
        <li>Total Questions: 10</li>
        <li>Types of Questions: MCQs</li>
        <li>Duration: 10 Mins</li>
        <li>Marking Scheme: Every Correct response, get 1 mark</li>
        <li>
          All the progress will be lost, if you reload during the assessment
        </li>
      </ol>

      {/* START BUTTON */}
      <Link to="/assessment">
        <button type="button">Start Assessment</button>
      </Link>
    </div>
  )
}

export default Home