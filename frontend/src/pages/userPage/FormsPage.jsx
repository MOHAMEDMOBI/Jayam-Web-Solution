import { useEffect, useState } from 'react';
import api from '../../services/Api'
import { useNavigate } from 'react-router-dom';
import {toast} from 'react-toastify'

const FormsPage = () => {
  const [forms, setForms] = useState([]);
  const navigate = useNavigate();

    const getForm =()=>{
     const token =  localStorage.getItem('token')
        api.get('/forms',{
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
    <div>
      <h2 className='fw-bold ms-4 mt-2'>Available Forms</h2>
      {forms.map(form => (
        <div className='container fw-bold box-shadow text-center col-6 mt-3'
          key={form._id}
          onClick={() => navigate(`/form/${form._id}`)}
          style={{ cursor: 'pointer', marginBottom: 10 }}
        >
          {form.form_name}
        </div>
      ))}
    </div>
  );
};

export default FormsPage;
