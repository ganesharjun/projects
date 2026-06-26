import React from 'react'
import errorimage from './assets/errorimg3.gif'
import { Link } from 'react-router'

const NoPage = () => {
  return (
    <div className='Container ms-auto tect-center'>
        <Link to={'/'}>
             <img src={errorimage} className='w-50' alt="" />
        </Link>
    </div>
  )
}

export default NoPage