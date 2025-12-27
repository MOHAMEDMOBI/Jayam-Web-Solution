import React,{useState} from 'react'
import { Link,useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'
import {toast} from 'react-toastify'
const ResetPassword = () => {
      const [password,setPassword] = useState('')
      const [confirmPassword,setConfirmPassword] = useState('')
      const [loading,setLoading] = useState(false)

      const {token} = useParams();
      const navigate = useNavigate();

      
      const handleSubmit = (e)=>{
        e.preventDefault();
        setLoading(true)
        axios.put(`http://localhost:3000/api/user/password/reset/${token}`,{password})
        .then((res)=>{
          console.log(res.data.message)
          toast.success(res.data.message)
          navigate('/login')
          setLoading(false)
        })
        .catch((err)=>{
          console.log(err.response.data.message)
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
                        <h3 className='fw-bold text-primary text-center mb-3'>Reset Password</h3>
                        <form onSubmit={handleSubmit}>
                            <div className="mb-2">
                                <input type="password" 
                                className='form-control' 
                                placeholder='New Password'
                                autoComplete='off'
                                value={password}
                                onChange={(e)=>setPassword(e.target.value)}
                                />
                            </div>
                             <div className="mb-2">
                                <input type="password" 
                                className='form-control' 
                                placeholder='Confirm Password'
                                autoComplete='off'
                                value={confirmPassword}
                                onChange={(e)=>setConfirmPassword(e.target.value)}
                                />
                            </div>
                             { loading && (
                                <div className="d-flex justify-content-center">
                                    <div className="spinner-border" role="status">
                                    <span className="visually-hidden">Loading...</span>
                                    </div>
                            </div>)}
                             
                             <div className="mb-3">
                                <button className='btn btn-outline-primary form-control' disabled={loading}>{loading ? 'Please wait..':'Submit'}</button>
                            </div>
                        </form>
                        </div>
                    </div>  
             </div>
            </div>
    </div>
  )
}

export default ResetPassword