import React, { useEffect, useRef } from 'react'

const RefExample = () => {

    const qtyref = useRef()
    const increment = () => {
        qtyref.current.value++;
        qtyref.current.focus++;
    }

    useEffect(() => {
        alert('Rendered')
    })

  return (
    <div className='container p-5'>
        <h2>RefExample</h2>
        <input ref={qtyref} placeholder='No Of Items' />
        <button onClick={increment}>+</button>
    </div>
  )
}

export default RefExample