import axios from 'axios'
import React, { Component } from 'react'

export default class StudentsData extends Component {
    constructor(){
        super()

        this.state = {
            students : [],
            id: '',
            name: '',
            course: '',
            status: ''
        }
    }
    componentDidMount(){
        // axios.get('http://localhost:5000/students')
        // .then((res) =>this.setState({students:res.data}))
        // .catch((err)=>console.log(err))
        
        this.fetchStudents()
    }
    fetchStudents = () =>{
      axios.get('http://localhost:5000/students')
      .then((res) =>this.setState({students:res.data}))
      .catch((err)=>console.log(err))
    }
    deleteStudent = (sid) =>{
      axios.delete(`http://localhost:5000/students/${sid}`)
      .then((res) => alert('Student Data Deleted'))
      .catch((err)=>console.log(err)
      )
    }
    getOneStudent = (sid) =>{
      axios.get(`http://localhost:5000/students/${sid}`)
      .then((res)=>{
          this.setState({
            id: res.data.id,
            name: res.data.name,
            course: res.data.course,
            status: res.data.status
          })
        })
      .catch((err) =>console.log(err)
      )
    }
    changeData = (e) =>{
      this.setState({
        [e.target.name] : e.target.value
      })
    }
    submitHandler = (e) =>{
      e.preventDefault()
      const {id, name, course, status} = this.state
      axios.put(`http://localhost:5000/students/${id}`,{id, name, course, status})
      .then((res)=>{
        alert('student details updated')
        this.fetchStudents()
      })
      .catch((err) => console.log(err))
    }
  render() {
    return (
      <div className='container p-5'>
        <h2>StudentsData - {this.state.students.length}</h2>
        <table className='table table-bordered'>
            <thead>
              <tr>
                <th>Name</th>
                <th>Course</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {
                this.state.students.map((student, index) =>{
                  return(
                    <tr key={index}>
                      <td>{student.name}</td>
                      <td>{student.course}</td>
                      <td>{student.status}</td>
                      <td>
                        <button data-bs-target='#update' data-bs-toggle='modal' onClick={()=>this.getOneStudent(student.id)}>Edit</button>
                        <button onClick={()=>this.deleteStudent(student.id)}>Delete</button>
                      </td>
                    </tr>
                  )
                })
              }
            </tbody>
        </table>
        <div className='modal fade' id='update'>
              <div className='modal-dialog'>
                  <div className='modal-content'>
                      <div className='modal-header'>
                        <h2>Update State</h2>
                      </div>
                      <div className='modal-body'>
                        <form onSubmit={this.submitHandler}>
                          <input type='text' name='name' value={this.state.name} onChange={this.changeData} placeholder='student name' className='form-control mb-3'/>
                          <input type='text' name='course' value={this.state.course} onChange={this.changeData} placeholder='course' className='form-control mb-3'/>
                          <input type='text' name='status' value={this.state.status} onChange={this.changeData} placeholder='status' className='form-control mb-3'/>
                          <input type='submit' data-bs-dismiss='modal' value={`update student`} className='form-control mb-3'/>
                        </form>
                      </div>
                      <div className='modal-footer'></div>
                  </div>
              </div>
        </div>
      </div>
    )
  }
}
