import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Adduser() {

    const navigate = useNavigate()

    const [FormData ,setFormData] = useState({
        customer :"",
        product :"",
        price : "",
        date : ""
    })

    function handleChange(e){
        setFormData({
            ...FormData,
            [e.target.name] : [e.target.value],
        })
    }

        function saveUser(e){
            e.preventDefault();
            let users = JSON.parse(localStorage.getItem("users")) || [];
            users.unshift({
                id : users.length + 1,
                customer : FormData.customer,
                product : FormData.product,
                price : FormData.price,
                date : FormData.date 
            })
            localStorage.setItem("users",JSON.stringify(users))
            alert("user added Successfully")
            navigate("/display")

        }
    
  return (
    <div>
        
      <div className='col-md-10 p-4'>
        <div className='card'>
            
            <div className='card-header bg-success'>
                <h3>Add User</h3>
            </div>
            <div className='card-body'>
                <form onSubmit={saveUser}>
                <div className='mb-3'>
                    <label>Customer Name</label>
                <input type='text' className='form-control' placeholder='Enter Customer Name' name='customer' value={FormData.customer} onChange={handleChange} required />
                </div>
                <div className='mb-3'>
                    <label>product</label>
                    <select className='form-select' name='product' value={FormData.product} onChange={handleChange} required>
                        <option value=''>Product</option>
                        <option>Laptop</option>
                        <option>Dress</option>
                        <option>Sports</option>
                    </select>
                </div>
                <div className='mb-3'>
                    <label>Price</label>
                    <input type='number' className='form-control' placeholder="Enter a price" name='price' value={FormData.price} onChange={handleChange} required />
                </div>

                 <div className='mb-3'>
                    <label>Date</label>
                    <input type='date' className='form-control' placeholder="Enter a price" name='date' value={FormData.date} onChange={handleChange} required />
                </div>
                <button className='btn btn-success' type='submit'>Add user</button>
                </form>
            </div>
        </div>
        
      </div>
    </div>
  )
}

export default Adduser