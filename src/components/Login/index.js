import {useState} from 'react'
import Cookies from 'js-cookie'
import {useHistory, Redirect} from 'react-router-dom'

const Login = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const history = useHistory()

  const jwtToken = Cookies.get('jwt_token')
  if (jwtToken !== undefined) {
    return <Redirect to="/" />
  }

  const onSubmitForm = async event => {
    event.preventDefault()

    const userDetails = {username, password}

    const response = await fetch('loginApiUrl', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userDetails),
    })

    const data = await response.json()

    if (response.ok) {
      Cookies.set('jwt_token', data.jwt_token, {expires: 30})
      history.replace('/')
    } else {
      setErrorMsg(data.error_msg)
    }
  }

  const onChangeShowPassword = () => {
    setShowPassword(prev => !prev)
  }

  return (
    <div>
      {/* LOGIN IMAGE */}
      <img
        src="https://assets.ccbp.in/frontend/react-js/assessment-login-img.png"
        alt="login website logo"
      />

      <form onSubmit={onSubmitForm}>
        {/* USERNAME */}
        <label htmlFor="username">USERNAME</label>
        <input
          id="username"
          type="text"
          value={username}
          onChange={event => setUsername(event.target.value)}
        />

        {/* PASSWORD */}
        <label htmlFor="password">PASSWORD</label>
        <input
          id="password"
          type={showPassword ? 'text' : 'password'}
          value={password}
          onChange={event => setPassword(event.target.value)}
        />

        {/* SHOW PASSWORD */}
        <div>
          <input
            id="showPassword"
            type="checkbox"
            checked={showPassword}
            onChange={onChangeShowPassword}
          />
          <label htmlFor="showPassword">Show Password</label>
        </div>

        <button type="submit">Login</button>

        {errorMsg && <p>{errorMsg}</p>}
      </form>
    </div>
  )
}

export default Login
