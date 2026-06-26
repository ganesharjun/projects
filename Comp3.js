import React, { useContext } from 'react'
import { UserData } from './MainComp'

const Comp3 = () => {
    const [count, setCount] = useContext(UserData)
  return (
    <div>
        <h2>Counter : {count} </h2>
        <button onClick={() => setCount(count+1)}>Add</button>
        <p>Comp3</p>
    </div>
  )
}

export default Comp3