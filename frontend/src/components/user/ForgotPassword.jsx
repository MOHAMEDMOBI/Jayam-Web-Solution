import React,{useState} from 'react'
import { Link,useNavigate } from 'react-router-dom'
import axios from 'axios'
import {toast} from 'react-toastify'
const ForgotPassword = () => {
      const [email,setEmail] = useState('')
      const [loading,setLoading] = useState(false)
      const navigate = useNavigate()
     
      const handleSubmit = (e)=>{
        e.preventDefault();
        setLoading(true)
        axios.post('http://localhost:3000/api/user/forgot/password',{
            email
        })
        .then((res)=>{
            toast.success(res.data.message)
            navigate('/login')
            toast.success('Check your email!')
            setLoading(false)
        })
        .catch((err)=>{
            toast.error(err.response.data.message)
            setLoading(false)
        })
      }
  return (
    <div className='container'>
        <div className="row">
            <div className="d-flex justify-content-center align-items-center">
                <div className="col-12 col-md-6 col-lg-4">
                  <div className="box-shadow mt-5 mb-5 p-2 rounded">
                        <h3 className='fw-bold text-primary text-center mb-3'>Forgot Password</h3>
                        <form onSubmit={handleSubmit}>
                            <div className="mb-2">
                                <label htmlFor="" className='fw-bold form-label'>Email </label>
                                <input type="email" 
                                className='form-control' 
                                placeholder='Email'
                                autoComplete='off'
                                value={email}
                                onChange={(e)=>setEmail(e.target.value)}
                                />
                            </div>
                             { loading && (
                                <div className="d-flex justify-content-center">
                                    <div className="spinner-border" role="status">
                                    <span className="visually-hidden">Loading...</span>
                                    </div>
                            </div>)}
                             <div className="mb-3">
                                <button className='btn btn-color-2 form-control' disabled={loading}>{loading ? 'Please wait...':'Submit'}</button>
                            </div>
                        </form>
                            

                        </div>
                    </div>  
             </div>
            </div>
    </div>
  )
}

export default ForgotPassword