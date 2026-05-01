import { useState } from 'react'
import Login from './components/Login'
import Register from './components/Register'

function App() {
  const [isLogin, setIsLogin] = useState(true)

  return (
    <div className="container">
      <h1>{isLogin ? "Login" : "Register"}</h1>

      {isLogin ? <Login /> : <Register />}

      <p>
        {isLogin ? "Don't have an account?" : "Already have an account?"}
        <button onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? "Register" : "Login"}
        </button>
      </p>
    </div>
  )
}

export default App