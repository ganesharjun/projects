import React, { useCallback, useMemo, useState } from 'react'

const MemoExample = () => {
  const [count, setCount] = useState(0)
  const [number, setNumber] = useState(5)



  const result = useMemo(() => {
    return Factorial(number);
  }, [number])

  const add = useCallback(() => {
    setCount(count+1)
  },[count])

  return (
    <div className='container p-5'>
      <h2>Counter : {count}</h2>
      <button onClick={() => setCount(count+1)}>Add</button>
      <h2>Factorial : {result}</h2>
      <button onClick={() => setNumber(number+1)}>Add</button>
    </div>
  )
}

const Factorial = (num) => {
console.log(`Function  Executed number is ${num}` );


  let fact = 1;
  for(let i = 1; i <= num; i++){
    fact = fact*i;
  }
  return fact
}

export default MemoExample