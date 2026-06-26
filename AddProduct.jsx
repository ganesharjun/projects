import axios from 'axios'
import React, { useState } from 'react'

const AddProduct = () => {
    const [product, setProduct] = useState({name: '', brand: '', price: '', discount: '', cateogory:'', subCateogory:'', description:'', image:'', createdAt:''})
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState(null)
    const changeProduct = (e) =>{
        const {name, value} = e.target
        console.log(name, value);
        setProduct({ ...product, [name]:value})
    }
    const submitHandler = (e) =>{
        setLoading(true)
        e.preventDefault();
        
        axios.post(`http://localhost:5000/products`,product)
        .then((res) =>{
        setLoading(false)
        setMessage('new product added');
        setProduct({name: '', brand: '', price: '', discount: '', cateogory:'', subCateogory:'', description:'', image:'', createdAt:''})       
        })
        .catch((err) => {
            setLoading(false)
            setMessage(err.message)
        }
        )
    }
  return (
    <section className='container p-5'>
        <div className='col-lg-6 shadow p-5 mx-auto text-center'>
            {loading && <p className='text-center'><span className='spinner-border fs-6 text-primary'></span></p>}

            {message && <p className='text-center'><span className='text-success'>{message}</span></p>}
            <h2>Add Product</h2>
            <form action="" onSubmit={submitHandler}>
                <input name='name' value={product.name} onChange={changeProduct} placeholder='product name' className='form-control mb-3'/>
                <input name='brand' value={product.brand} onChange={changeProduct} placeholder='brand name' className='form-control mb-3'/>
                <input type='number' name='price' value={product.price} onChange={changeProduct} placeholder='product original price' className='form-control mb-3'/>
                <input type='number' name='discount' value={product.discount} onChange={changeProduct} placeholder ='price discount %%%' className='form-control mb-3'/>
                <input name='category' value={product.category} onChange={changeProduct} placeholder='product category' className='form-control mb-3'/>
                <input name='subCategory' value={product.subCategory} onChange={changeProduct} placeholder='product subCategory' className='form-control mb-3'/>
                <input type='url' name='image' value={product.image} onChange={changeProduct} placeholder='product image path' className='form-control mb-3'/>
                <input type='datetime-local' name='createdAt' value={product.createdAt} onChange={changeProduct} className='form-control mb-3'/>
                <textarea name='description' value={product.description} onChange={changeProduct} rows={5} cols={30} className='form-control mb-3' placeholder='product description'></textarea>
                <input type='submit' className='form-control mb-3 btn btn-primary'/>
            </form>
        </div>
    </section>
  )
}

export default AddProduct