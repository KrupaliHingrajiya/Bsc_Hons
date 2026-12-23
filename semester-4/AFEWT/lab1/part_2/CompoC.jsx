
import React from 'react'
import CompoD from "./CompoD"

function CompoC({ name, setName }) {

  return (
    <CompoD name={name} setName={setName} />
  )

}

export default CompoC
