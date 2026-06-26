import axios from 'axios';
import React, { useState } from 'react'

const AddReview = ({id}) => {
    const [review, setReview] = useState({name:'', comment:'', rating: 0, pid: id})

    const changeReview = (e) => {
        const {name, value} = e.target;
        setReview({...review, [name] : value})
    }
    const submithandler = (e) => {
        e.preventDefault()
        axios.post(`http://localhost:5000/reviews`, review)
        .then(()=>{
            alert('review added')
            setReview({name:'', comment:'', rating: 0, pid: id})
        })
    }
  return (
    <form onSubmit={submithandler}>
    <div className='row'>
            <div className='col-md-6 col-lg-3'>
                <input type='text' name='name' onChange={changeReview} value={review.value} placeholder='your name' required className='form-control'/>
            </div>
            <div className='col-md-6 col-lg-3'>
                <input type='number' name='rating' onChange={changeReview} min={0} max={5} value={review.rating} placeholder='product rating' required className='form-control'/>
            </div>
            <div className='col-md-6 col-lg-3'>
                <input type='text' name='comment' onChange={changeReview} value={review.comment} placeholder='your comments' required className='form-control'/>
            </div>
            
            <input type='submit' className='form-control' value={'Add Review'}/>
    </div>
    </form>
  )
}

export default AddReview