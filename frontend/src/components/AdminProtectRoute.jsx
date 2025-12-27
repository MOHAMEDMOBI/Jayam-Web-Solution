import { Navigate } from "react-router-dom";
import { toast } from "react-toastify";

const AdminProtectRoute = ({children})=>{
    const token = localStorage.getItem('token')
    const role =  localStorage.getItem('admin')

    if(!token || role!=='admin'){
        
        return <Navigate to='/' replace/>
    }

    return children
    
}

export default AdminProtectRoute