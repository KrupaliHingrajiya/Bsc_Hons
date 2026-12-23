
import React, { useState } from 'react'

function CompoA({ onLogin }) {

  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")

  return (
    <div>
      <h2>Login Form</h2>

      <form onSubmit={(e) => {
        e.preventDefault()
        onLogin(username, password)
      }}>

        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <br /><br />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <br /><br />

        <button type="submit">Login</button>

      </form>
    </div>
  )
}

export default CompoA
