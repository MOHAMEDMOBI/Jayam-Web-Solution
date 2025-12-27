import {Link, useNavigate} from 'react-router-dom'
import axios from 'axios'
import {toast} from 'react-toastify'
const Header = () => {
    const navigate = useNavigate();
    const userAuth = localStorage.getItem('token') 
    const handleSignup = ()=>{
        navigate('/register')
    }
     const handleLogin = ()=>{
        navigate('/login')
    }
    const logout = ()=>{
        axios.get('http://localhost:3000/api/user/logout')
        .then((res)=>{
            toast.success(res.data.message)
            localStorage.removeItem('token')
            navigate('/login')
        })
        .catch((err)=>{
          toast.error(err.response.data.message)
        })
    }

  
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light">
  <div className="container-fluid">
    <Link className="navbar-brand fw-bold" to="/"><span className='text-danger'>Jayam</span> Web Solution</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav ms-auto me-5">
      { !userAuth ? <>
        <li className="nav-item me-2 mb-2">
          <button className='btn btn-outline-dark fw-bold' onClick={handleSignup}>Signup</button>
        </li>

        <li className="nav-item me-2 mb-2">
          <button className='btn btn-outline-dark fw-bold'  onClick={handleLogin}>Login</button>
        </li></>:

        <li className="nav-item me-2 mb-2">
          <button className='btn btn-outline-dark fw-bold' onClick={logout}>Logout</button>
        </li>}
       
      </ul>
    </div>
  </div>
</nav>
  )
}

export default Header