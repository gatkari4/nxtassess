import {useEffect, useState} from 'react'
import {useHistory, Link} from 'react-router-dom'
import Cookies from 'js-cookie'

const Assessment = () => {
  const history = useHistory()

  const [questions, setQuestions] = useState([])
  const [time, setTime] = useState(600) // 10 minutes = 600 seconds

  // Logout function
  const logout = () => {
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  // Fetch questions (change API if needed)
  useEffect(() => {
    const getQuestions = async () => {
      try {
        const response = await fetch('https://apis.ccbp.in/assess/questions')
        const data = await response.json()
        setQuestions(data.questions || [])
      } catch (error) {
        console.log(error)
      }
    }

    getQuestions()
  }, [])

  // Timer logic
  useEffect(() => {
    if (time === 0) {
      history.replace('/results')
      return
    }

    const timerId = setInterval(() => {
      setTime(prev => prev - 1)
    }, 1000)

    return () => clearInterval(timerId)
  }, [time, history])

  // Convert time to mm:ss format
  const getFormattedTime = () => {
    const minutes = String(Math.floor(time / 60)).padStart(2, '0')
    const seconds = String(time % 60).padStart(2, '0')
    return `${minutes}:${seconds}`
  }

  // Submit assessment
  const submitAssessment = () => {
    history.replace('/results')
  }

  return (
    <div>
      {/* Header */}
      <header>
        <Link to="/">
          <img src="/logo.png" alt="website logo" />
        </Link>
        <button type="button" onClick={logout}>
          Logout
        </button>
      </header>

      {/* Timer */}
      <p>{getFormattedTime()}</p>

      {/* Questions */}
      <div>
        {questions.map(each => (
          <div key={each.id}>
            <p>{each.question_text}</p>
          </div>
        ))}
      </div>

      {/* Submit Button */}
      <button type="button" onClick={submitAssessment}>
        Submit Assessment
      </button>
    </div>
  )
}

export default Assessment
