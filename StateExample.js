

import React, { Component } from 'react'

export default class StateExample extends Component {
    constructor(){
        super()
        this.state ={
            count:0
        }
    }
    increment = () =>{
        this.setState({
            count: this.state.count+1
        })
    }
    decrement = () =>{
        this.setState({
            count: this.state.count-1
        })
    }
  render() {
    return (
      <div className='container p-5'>
        <h2>Counter: {this.state.count}</h2>
        <button onClick={this.increment}>increment</button>
        <br/>
        <button onClick={this.decrement}>decrement</button>
      </div>
    )
  }
}
