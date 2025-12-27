import { useState,useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"
import axios from "axios"
import {toast} from 'react-toastify'
const Signup = () => {
  const [name,setName] = useState('')
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  const [loading,setLoading] = useState(false)
  const navigate = useNavigate();

  const handleSubmit = (e)=>{
    e.preventDefault();
    setLoading(true)  
    
    axios.post('http://localhost:3000/api/user/register',{
      name,email,password
    },{withCredentials:true})
    .then((res)=>{
      setLoading(false)
        toast.success(res.data.message)
        setTimeout(()=>{
          navigate('/')
        },1500)
      localStorage.setItem('token',res.data.token)
      localStorage.setItem('admin',res.data.user.role)
    })
    .catch((err)=>{
      setLoading(false)
      toast.error(err.response.data.message)
    })
  }
  return (
    <div className="container">
        <div className="row">
            <div className="d-flex justify-content-center align-items-center">
                <div className="col-12 col-md-6 col-lg-4 mt-5">
                   <div className="box-shadow rounded mt-0 mb-4">

                     <form action="" className="form-group mt-2 mb-3" onSubmit={handleSubmit}>
                        <h3 className="color-2 fw-bold text-center mt-2">Signup</h3>
                        <div className="col-12 mt-3">
                            <label htmlFor="name" className="form-label text-start fw-bold">Name:</label>
                            <input type="text" 
                                   className="form-control"
                                   placeholder="Enter the your name..."
                                   value={name}
                                   onChange={(e)=>setName(e.target.value)}
                                   />
                        </div>

                        <div className="col-12 mt-3">
                            <label htmlFor="email" className="form-label text-start fw-bold">Email:</label>
                            <input type="email" 
                                   className="form-control"
                                   placeholder="Enter the your email..."
                                   value={email}
                                   onChange={(e)=>setEmail(e.target.value)}
                                   />
                        </div>

                        <div className="col-12 mt-3">
                            <label htmlFor="password" className="form-label text-start fw-bold">Password:</label>
                            <input type="password" 
                                   className="form-control"
                                   placeholder="Enter the your password"
                                   value={password}
                                   onChange={(e)=>setPassword(e.target.value)}
                                   />
                        </div>
                        { loading && (
                            <div className="d-flex justify-content-center">
                                <div className="spinner-border" role="status">
                                  <span className="visually-hidden">Loading...</span>
                                </div>
                            </div>)}
                        <div className="col-12 mt-3">
                           <button className="btn btn-color-2" disabled={loading}>{loading ? 'Please wait...':'Signup'}</button>
                        </div>
                    </form>
                    <p className="text-muted fw-bold">Already have an account ? <Link to='/login' className="text-decoration-none">Login</Link></p>
                   </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Signup