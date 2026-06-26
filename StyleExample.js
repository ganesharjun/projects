import React from 'react'
import './Style.css'

const StyleExample = () => {
    const styles = {
        color:'blue',
        backgroundColor:'gray',
        textAlign:'center'
    }
  return (
    <div>
    <h2 style={{color:'red',textAlign:'center',backgroundColor:'greenyellow'}}>In-Line StyleExample</h2>
    <h2 style={styles}>Internal Style Example</h2>
    <h2 className='success'>External Style Example</h2>
    </div>
  )
}

export default StyleExample