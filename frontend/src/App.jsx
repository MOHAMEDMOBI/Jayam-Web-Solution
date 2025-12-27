import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import './App.css'
import {ToastContainer} from 'react-toastify'
import Login from './components/user/Login'
import Signup from './components/user/Signup'
import Header from './components/layout/Header'
import FormsPage from './pages/userPage/FormsPage'
import ForgotPassword from './components/user/forgotPassword'
import UserProtectRoute from './components/userProtectRoute'
import FillFormPage from './pages/userPage/FillFormPage'
import CreateForm from './pages/adminPage/CreateForm'
import AdminProtectRoute from './components/AdminProtectRoute'
import AdminPage from './pages/adminPage/AdminPage'
import GetAllForm from './pages/adminPage/getAllForm'
import FormResponsesPage from './pages/adminPage/FormResponsePage'


function App() {
  return (
    <div>
      <ToastContainer theme='dark'/>
     <Router>
      <Header/>
      <Routes>
        <Route path='/login' element={<Login/>}/>
        <Route path='/register' element={<Signup/>}/>
        <Route path='/forgot/password' element={<ForgotPassword/>}/>

        {/* User */}
        <Route path='/' element={<UserProtectRoute><FormsPage/></UserProtectRoute>}/>
        <Route path='/form/:id' element={<UserProtectRoute><FillFormPage/></UserProtectRoute>}/>

        {/* Admin */}
        <Route path='/admin' element={<AdminProtectRoute><AdminPage/></AdminProtectRoute>}/>
        <Route path='/admin/form' element={<AdminProtectRoute><GetAllForm/></AdminProtectRoute>}/>
        <Route path='/admin/createForm' element={<AdminProtectRoute><CreateForm/></AdminProtectRoute>}/>
        <Route path='/admin/:formId/response' element={<AdminProtectRoute><FormResponsesPage/></AdminProtectRoute>}/>
      </Routes>
     </Router>
    </div>
  )
}

export default App
