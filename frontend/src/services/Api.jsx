import axios from "axios" 

const Api = axios.create({
    baseURL : 'http://localhost:3000/api'
}) 

// // admin api 
// export const createForm = (data) => api.post('/forms/admin/forms',data)
// export const getFormResponse = (formId) => api.get(`forms/admin/${formId}/response`)

// // User api 
// export const getForm  = api.get('/forms')
// export const getFormById =(id)=>api.get(`/forms/${id}`)

export default Api