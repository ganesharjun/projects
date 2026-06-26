import axios from 'axios';
import React, { Component } from 'react'

export default class AddStudent extends Component {
    constructor(){
        super();
        this.state = {
            name : '',
            course : '',
            status : ''
        }
    }
    changeData = (e) => {
        const{name,value} = e.target;
        this.setState({
            [name] : value
        })
    }
    submitHandler = (e) =>{
        e.preventDefault()
        console.log(this.state);
        
        axios.post('https://fakestoreapiserver.reactbd.org/api/products/', this.state)
        .then((res) =>{
            alert('New Student Added')
            this.setState({
                name: '',
                course : '',
                status : ''
            })
        })
        .catch((err) => console.log(err));
        
    }
  render() {
    const {course, name, status} = this.state
    return (
      <div className='container p-5'>
        <div className='col-lg-6 shadow p-5 mx-auto'>
            <h2>AddStudent</h2>
            <form onSubmit={this.submitHandler}>
                <input name='name' value={name} onChange={this.changeData} placeholder='studentname' className='form-control mb-3'/>
                <input name='course' value={course} onChange={this.changeData} placeholder='coursejoined' className='form-control mb-3'/>
                <input name='status' value={status} onChange={this.changeData} placeholder='studentstatus' className='form-control mb-3'/>
                <input type='submit' className='form-control mb-3'/>
            </form>
        </div>
      </div>

    )
  }
}
