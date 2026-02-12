import "./login.css"

const Login = () => {
  return (
    <div className="login-container">
      <div className="login">
      <h1>Login to SkillX</h1>
      <form className="items" id="loginForm">
        <div className="field">
          <input type="email" id="email" placeholder="email" />
          <small className="error"></small>
        </div>
        <div className="field password-box">
          <input type="password" id="password" placeholder="Password" />
          <i className="fa-solid fa-eye toggle-password"></i>
          <small class="error"></small>
        </div>
        <small className="error"></small>
        <button type="submit">Login</button>
        <a href="forgot.html" class="forgot">Forgotten password?</a>
        <p>create an account <a href="signup.html">click here</a></p>
      </form>
    </div>
    </div>
  )
}

export default Login