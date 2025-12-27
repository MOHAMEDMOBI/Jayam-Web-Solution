import { useEffect, useState } from 'react';
import api from '../../services/Api'
import { useNavigate } from 'react-router-dom';
import {toast} from 'react-toastify'
import Sidebar from './sidebar'
const GetAllForm = () => {
  const [forms, setForms] = useState([]);
  const navigate = useNavigate();

    const getForm =()=>{
     const token =  localStorage.getItem('token')
        api.get('/forms/admin/forms',{
          headers:{
            Authorization: `Bearer ${token}`
          }
        })
        .then((res)=>{
          console.log(res.data.forms)
          setForms(res.data.forms)
        })
        .catch((err)=>{
           toast.error(err.response.data.message)
        })
    }

    useEffect(()=>{
      getForm()
    },[])

  return (
    <div className='d-flex'>
        <Sidebar/>
    <div className='container'>
      <h2 className='fw-bold ms-4 mt-2'>All Forms</h2>
      {forms.map(form => (
        <div className='container fw-bold box-shadow col-6 text-center  mt-3'
          key={form._id}
          onClick={() => navigate(`/admin/${form._id}/response`)}
          style={{ cursor: 'pointer', marginBottom: 10 }}
        >
          {form.form_name}
        </div>
      ))}
    </div>
    </div>
  );
};

export default GetAllForm;
