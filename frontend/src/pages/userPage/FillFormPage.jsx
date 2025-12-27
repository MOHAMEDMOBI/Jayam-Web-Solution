import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../../services/api'; 
import { toast } from 'react-toastify';

const FillFormPage = () => {
  const { id } = useParams();

  const [formName, setFormName] = useState('');
  const [fields, setFields] = useState([]);
  const [values, setValues] = useState({});

  const token = localStorage.getItem('token');

  // 🔹 Fetch form + fields
  const getFormById = async () => {
    try {
      const res = await api.get(`/forms/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      console.log('FIELDS 👉', res.data.fields);

      setFormName(res.data.form_name);
      setFields(res.data.fields);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to load form');
    }
  };

  useEffect(() => {
    getFormById();
  }, []);

  // 🔹 Handle input change
  const handleChange = (fieldId, value) => {
    setValues(prev => ({
      ...prev,
      [fieldId]: value
    }));
  };

  // 🔹 Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      user_id: '65c1e900a2b3c4567890abce', // example user id
      values: Object.entries(values).map(([field_id, value]) => ({
        field_id,
        value
      }))
    };

    try {
      const res = await api.post(
        `/forms/${id}/submit`,
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      toast.success(res.data.message || 'Form submitted');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Submit failed');
    }
  };

  if (!fields) {
    return <p className="fw-bold ms-5 mt-3">Loading...</p>;
  }

  return (
    <div className="d-flex justify-content-center mt-5">
      <form onSubmit={handleSubmit} className="col-6">

        <h2 className="fw-bold text-center mb-4">
          {formName}
        </h2>

        {fields.map(field => (
          <div key={field._id} className="mb-3">
            <label className="form-label fw-bold">
              {field.label}
            </label>

            {/* TEXT */}
            {field.type === 'text' && (
              <input
                type="text"
                className="form-control"
                placeholder={field.placeholder}
                required={field.required}
                onChange={(e) =>
                  handleChange(field._id, e.target.value)
                }
              />
            )}

            {/* TEXTAREA */}
            {field.type === 'textarea' && (
              <textarea
                className="form-control"
                placeholder={field.placeholder}
                required={field.required}
                onChange={(e) =>
                  handleChange(field._id, e.target.value)
                }
              />
            )}

            {/* NUMBER */}
            {field.type === 'number' && (
              <input
                type="number"
                className="form-control"
                placeholder={field.placeholder}
                required={field.required}
                onChange={(e) =>
                  handleChange(field._id, e.target.value)
                }
              />
            )}

            {/* DATE */}
            {field.type === 'date' && (
              <input
                type="date"
                className="form-control"
                required={field.required}
                onChange={(e) =>
                  handleChange(field._id, e.target.value)
                }
              />
            )}

            {/* DROPDOWN */}
            {field.type === 'dropdown' && (
              <select
                className="form-control"
                required={field.required}
                onChange={(e) =>
                  handleChange(field._id, e.target.value)
                }
              >
                <option value="">Select</option>
                {field.options?.map(opt => (
                  <option key={opt._id} value={opt.text}>
                    {opt.text}
                  </option>
                ))}
              </select>
            )}

            {/* CHECKBOX */}
            {field.type === 'checkbox' && (
              <div className="form-check">
                <input
                  type="checkbox"
                  className="form-check-input"
                  onChange={(e) =>
                    handleChange(field._id, e.target.checked)
                  }
                />
                <label className="form-check-label">
                  {field.label}
                </label>
              </div>
            )}
          </div>
        ))}

        <button type="submit" className="btn btn-outline-primary w-100">
          Submit
        </button>
      </form>
    </div>
  );
};

export default FillFormPage;
