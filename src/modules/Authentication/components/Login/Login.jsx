import axios from 'axios';
import React from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'

export default function Login({saveLoginData}) {
  let navigate=useNavigate();

  let {register,formState:{errors},handleSubmit} = useForm();

  const onSubmit=async (data)=>{    
      try {
        const response =await axios.post('https://upskilling-egypt.com:3006/api/v1/Users/Login',data);
        localStorage.setItem('token',response.data.token);  
        saveLoginData();
        navigate('/dashboard')    
      } catch (error) {
        console.log(error); 
      }
  }

  return (
    <div>

       <div className="title">
         <h3 className='h5'>Log In</h3>
         <span className='text-muted'>Welcome Back! Please enter your details</span>
       </div>
       <form onSubmit={handleSubmit(onSubmit)}>
         <div className="input-group mb-2">
            <span className='input-group-text'>
              <i className='fa fa-envelope'></i>
            </span>
            <input {...register('email',
            {
              required:'Field is required',
              pattern:{
                value:/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/,
                message:'Email is not valid'
              }
            })} type="email" placeholder='enter your email' className="form-control" aria-describedby="emailelpBlock"/>
         </div>
         {errors.email && <span className='text-danger'>{errors.email.message}</span>}
         <div className="input-group">
            <span className='input-group-text'>
              <i className='fa fa-key'></i>
            </span>
            <input {...register('password', {
              required:'Field is required'
            })} type="password" placeholder='enter your password' className="form-control" aria-describedby="passwordelpBlock"/>
         </div>
         {errors.password && <span className='text-danger'>{errors.password.message}</span>}

         <div className="links d-flex justify-content-between my-3">
           <Link to='/register' className='text-muted text-decoration-none'>
            Register Now?
          </Link>
           <Link to='/forget-pass' className='text-success text-decoration-none'>
            Forget Paasword?
          </Link>
         </div>
         <button className='btn btn-success w-100'>Login</button>
       </form>
    </div>
  )
}
