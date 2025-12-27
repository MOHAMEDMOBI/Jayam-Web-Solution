import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
const Login = () => {
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  const [loading,setLoading] = useState(false)
  const navigate = useNavigate();

  const handleSubmit =(e)=>{
    e.preventDefault();
    setLoading(true)

    axios.post('http://localhost:3000/api/user/login',{
      email,password
    },{withCredentials:true})
    .then((res)=>{
      toast.success(res.data.message)
      setLoading(false)
      setTimeout(()=>{
        navigate('/')
      },1500)
      localStorage.setItem('token',res.data.token)
      localStorage.setItem('admin',res.data.user.role)
    })
    .catch((err)=>{
      toast.error(err.response.data.message)
      setLoading(false)
    })
  }

  return (
    <div className="container">
        <div className="row">
            <div className="d-flex justify-content-center align-items-center">
                <div className="col-12 col-md-6 col-lg-4 mt-5 ">
                   <div className="box-shadow rounded mt-5 mb-4">

                     <form action="" className="form-group mt-2 mb-3" onSubmit={handleSubmit}>
                        <h3 className="color-2 fw-bold text-center mt-2">Login</h3>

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
                        <Link to='/forgot/password' className="text-decoration-none fw-bold text-end mt-1"><p>forgot password?</p></Link>
                        <div className="col-12 mt-3">
                           <button className="btn btn-color-2" disabled={loading}>{loading? 'Please wait...' :'Login'}</button>
                        </div>
                    </form>
                    <p className="text-muted fw-bold">Don't have an account ? <Link to='/register' className="text-decoration-none">Signup</Link></p>
                   </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Login