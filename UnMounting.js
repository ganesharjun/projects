import React, { Component } from 'react'
import Welcome from './Welcome';

export default class UnMounting extends Component {
    constructor(){
        super()
        this.state = {
            login: true
        }
    }
    logout = () =>{
        this.setState({
            login: false
        })
    }
  render() {
    let msg = '';
    if(this.state.login){
        msg = <Welcome/>
    }
    else{
        msg = 'Please Login Again';
    }
    return (
      <div>
        <h2>{msg}</h2>
        <button onClick={this.logout}>LogOut</button>
      </div>
    )
  }
}
