import React, { createContext, useState } from 'react'
import Comp1 from './Comp1'
import Comp3 from './Comp3'

export const UserData = createContext()

const MainComp = () => {
    const [count, setCount] = useState(0)

  return (
    <div className='container p-5'>
        <UserData.Provider value = {[count, setCount]}>
        <h1>Counter : {count}</h1>
        <button onClick={() => setCount(count+1)}>Add</button>
        <p>MainComp</p>
        <Comp1 />
        </UserData.Provider>
    </div>
    
  )
}

export default MainComp