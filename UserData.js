import React, { Component } from 'react'
import axios from 'axios';

export default class UserData extends Component {
    constructor(){
        super()

        this.state = {
            users: []
        }
    }
    componentDidMount(){
        axios.get(`https://jsonplaceholder.typicode.com/users`)
        .then((result) =>{
            this.setState({
                users: result.data
            })            
        })
        .catch((error) =>{
            console.log(error);        
        })
    }
  render() {
    return (
      <div className='container p-5'>
        <h2>Users: {this.state.users.length}</h2>
       <table className='table table-bordered'>
        <thead>
            <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Address</th>
                <th>Phone</th>
                <th>Company</th>
            </tr>
        </thead>
        <tbody>
            {
                this.state.users.map((user,index) =>{
                    return(
                    <tr key={index}>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                        <td>{user.address.city}</td>
                        <td>{user.phone}</td>
                        <td>{user.company.name}</td>
                    </tr>
                    )
                })
            }
        </tbody>
       </table>
      </div>
    )
  }
}
