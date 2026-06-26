import React, { Component } from 'react'

export default class Welcome extends Component {
    componentWillUnmount(){
        alert('working')
    }
  render() {
    return (
      <div>Welcome</div>
    )
  }
}
