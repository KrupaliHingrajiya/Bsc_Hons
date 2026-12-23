import { useDebugValue } from "react"
import { useState } from "react"
export default function useToggle(initialValue = false){
    const[isOn, setIsOn] = useState(initialValue)
    useDebugValue(isOn ? "ON": "OFF")
    const toggle = () => setIsOn((prev)=> !prev)
    return [isOn, toggle]
}