import React from 'react'
import { Link, useParams } from 'react-router-dom'
const sidebar = () => {
  const {id} = useParams()
  return (
    
    <div className='bg-dark admin-sidebar'>
       <h3 className='fw-bold text-white p-1'>DashBoard</h3>
       <div className="row">
            <ul className='list-item  ul-list'>
               <Link to='/admin/createForm' className='text-decoration-none'> <li className='text-muted fw-bold'>Create Form</li></Link>
                <Link to={`/admin/form`} className='text-decoration-none'><li className='text-muted fw-bold'>Get All Form</li></Link>
            </ul>
       </div>
    </div>
  )
}

export default sidebar