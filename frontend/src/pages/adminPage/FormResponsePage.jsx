import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../../services/Api';
import Sidebar from './sidebar';
import { toast } from 'react-toastify';

const FormResponsesPage = () => {
  const { formId } = useParams();
  const [responses, setResponses] = useState([]);
  const token = localStorage.getItem('token');

  const getFormResponse = () => {
    api.get(`/forms/admin/${formId}/response`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then((res) => {
      setResponses(res.data.result);
    })
    .catch((err) => {
      toast.error(
        err.response?.data?.message || 'Failed to load responses'
      );
    });
  };

  useEffect(() => {
    if (formId) getFormResponse();
  }, [formId]);

  return (
    <div className='d-flex'>
      <Sidebar/>
    <table className="table table-bordered">
  <thead>
    <tr>
      <th>Submission</th>
      {responses[0]?.values.map(v => (
        <th key={v._id}>{v.field_label}</th>
      ))}
    </tr>
  </thead>

  <tbody>
    {responses.map((resp, index) => (
      <tr key={resp._id}>
        <td>{index + 1}</td>
        {resp.values.map(v => (
          <td key={v._id}>
            {Array.isArray(v.value)
              ? v.value.join(', ')
              : v.value}
          </td>
        ))}
      </tr>
    ))}
  </tbody>
</table>
</div>

  );
};

export default FormResponsesPage;
