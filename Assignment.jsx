import React, { Component } from 'react'
import axios from 'axios'
import { useState } from 'react'


export default function Assignment() {
    const [product, setProduct] = useState([]);

    axios.get(`https://fakestoreapiserver.reactbd.org/api/products/`)
    .then((r) => {
        console.log(r.data);
        
    })
    .catch((r) =>{
        console.log(r.err);
        
    })
  return (
    <div>
     {product.map((p,index) => {
                        return(
                            <tr key={index}>
                                <td>{p.name}</td>
                                <td>{p.brand}</td>
                                <td>{p.price}</td>
                                <td>{p.discount}%</td>
                                 <td>{p.category}</td>
                                  <td>{p.subCategory}</td>
                                  {/* <td>
                                    <button onClick={() => deleteProduct(p.id)} className='btn btn-danger me-2'><FaTrashAlt /></button>
                                     <button className='btn btn-primary'><FaPencilAlt /></button>
                                  </td> */}
                            </tr>
                        )
                    })}
    </div>
  )
}
