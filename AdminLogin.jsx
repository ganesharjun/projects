import axios from 'axios'
import React, { useContext, useEffect, useState } from 'react'
import { data, useNavigate } from 'react-router';
import { loginStatus } from '../../App';

const AdminLogin = () => {
    const [details,setDetails] = useState({email:'', password :''});
    const [users, setUsers] = useState([]);
    const navigate = useNavigate()
    const [token, setToken] = useContext(loginStatus)

    const changeDetails = (e) => {
        const {name, value} = e.target
        setDetails({...details, [name] : value})
    }
    useEffect(() =>{
        axios.get(`http://localhost:5000/users`)
        .then((res)=>setUsers(res.data))
    },[details])
    const submitHandler = (e) => {
        e.preventDefault()
        console.log(details);
        const {email, password} = details;

        // const exist = users.find((u) => u.email === email && u.password === password);
        const exist = email === 'admin@ss.com' && password === 'admin'

        if(exist)
        {
            setToken({status: true, data: exist})
            navigate('/dashboard')
        }
        else{
            alert('wrong credentials')
        }
        
    }
  return (
    <section className='container p-5'>
        <div className='text-center col-lg-6 p-5 shadow mx-auto'>
            <h3 className='mb-3'>Admin Login</h3>
                <form onSubmit={submitHandler}>
                    <input type='email' value={details.email} name='email' onChange={changeDetails} placeholder='email address' className='form-control mb-3' />
                    <input type='password' value={details.password}  name= 'password' onChange={changeDetails} placeholder='password' className='form-control mb-3' />
                    <input type='submit' value={'Login to Dashboard'} className='form-control mb-3 text-bg-primary' />
                </form>
        </div>
    </section>
  )
}

export default AdminLogin