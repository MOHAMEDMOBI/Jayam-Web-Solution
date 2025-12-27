import { useState } from 'react';
import api from '../../services/api';
import Sidebar from './sidebar';
import { toast } from 'react-toastify';

const CreateFormPage = () => {
  const [formName, setFormName] = useState('');
  const [fields, setFields] = useState([]);

  const token = localStorage.getItem('token');

  // ➕ Add new field
  const addField = () => {
    setFields(prev => [
      ...prev,
      {
        label: '',
        type: 'text',
        required: false,
        placeholder: '',
        options: []
      }
    ]);
  };

  // ✏️ Update field
  const handleFieldChange = (index, key, value) => {
    setFields(prev => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [key]: value };
      return updated;
    });
  };

  // 💾 Save form + fields (FIXED)
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formName) {
      toast.error('Form name is required');
      return;
    }

    if (fields.length === 0) {
      toast.error('Add at least one field');
      return;
    }

    try {
      // 1️⃣ CREATE FORM
      const formRes = await api.post(
        '/forms/admin/forms',
        { form_name: formName },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      const formId = formRes.data.form._id; // ✅ REAL ID

      // 2️⃣ ADD FIELDS
      await api.post(
        `/forms/admin/${formId}/fields`,
        { fields },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      toast.success('Form created successfully!');
      setFormName('');
      setFields([]);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Something went wrong');
    }
  };

  return (
    <div className="d-flex">
      <Sidebar />

      <div className="container mt-3">
        <h2 className="fw-bold mb-3">Create Form</h2>

        <div className="d-flex gap-2 mb-3 col-6">
          <input
            className="form-control"
            placeholder="Form Name"
            value={formName}
            onChange={(e) => setFormName(e.target.value)}
          />

          <button className="btn btn-outline-primary" onClick={addField}>
            Add Field
          </button>

          <button className="btn btn-outline-success" onClick={handleSubmit}>
            Save Form
          </button>
        </div>

        {fields.map((field, index) => (
          <div key={index} className="card p-3 mb-3 col-7">
            <div className="d-flex gap-2 mb-2">
              <input
                className="form-control"
                placeholder="Field Label"
                value={field.label}
                onChange={(e) =>
                  handleFieldChange(index, 'label', e.target.value)
                }
              />

              <select
                className="form-control"
                value={field.type}
                onChange={(e) =>
                  handleFieldChange(index, 'type', e.target.value)
                }
              >
                <option value="text">Text</option>
                <option value="textarea">Textarea</option>
                <option value="number">Number</option>
                <option value="date">Date</option>
                <option value="dropdown">Dropdown</option>
                <option value="radio">Radio</option>
                <option value="checkbox">Checkbox</option>
              </select>
            </div>

            {['text', 'textarea', 'number'].includes(field.type) && (
              <input
                className="form-control mb-2"
                placeholder="Placeholder"
                value={field.placeholder}
                onChange={(e) =>
                  handleFieldChange(index, 'placeholder', e.target.value)
                }
              />
            )}

            <div className="form-check">
              <input
                className="form-check-input"
                type="checkbox"
                checked={field.required}
                onChange={(e) =>
                  handleFieldChange(index, 'required', e.target.checked)
                }
              />
              <label className="form-check-label">Required</label>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CreateFormPage;
