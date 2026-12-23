
import React from 'react'
import CompoC from "./CompoC"

function CompoB({ text, setName, name }) {

  return (
    <div>
      <h3>Component B</h3>

      <button onClick={() => setName(text)}>
        Set Name
      </button>

      <CompoC name={name} setName={setName} />
    </div>
  )

}

export default CompoB
