import React, { useState, useCallback, memo } from 'react'

const Child = memo(function Child({ onShowMessage}){
    console.log("Child render")
    return <button onClick =  {onShowMessage}>Show Message</button>
})

export default function MemoCallback() {
    const[count,setCount] = useState(0)

    const handleClick = useCallback(()=>{
        console.log("Hell from the Child button!")
    },[])

    console.log("Parent rendered")

  return (
    <div>
      <h2>Parent Count: {count}</h2>
      <button onClick={()=>setCount(count+1)}>Increase Count</button>
      <Child onShowMessage={handleClick} />
    </div>
  )
}
