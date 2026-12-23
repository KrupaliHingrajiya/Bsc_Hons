
import React from 'react'
import CompoB from "./CompoB"

function CompoA({ name, setName }) {

  return (
    <CompoB name={name} setName={setName} />
  )

}

export default CompoA
