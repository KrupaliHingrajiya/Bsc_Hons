
import React, { useState } from 'react'
import CompoB from "./CompoB"

function CompoA({ name, setName }) {

  const [text, setText] = useState("")

  return (
    <div>
      <h3>Component A</h3>

      <input
        type="text"
        placeholder="Enter name"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <CompoB text={text} setName={setName} name={name} />
    </div>
  )

}

export default CompoA
