
import './App.css'
import Header from './components/Header';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import Signup from './pages/Signup';
import Login from './pages/Login';
import Courses from './pages/Courses';
import Footer from './components/Footer';
import { Route, Routes } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute';
import Dashboard from './pages/Dashboard';
import CourseCard from './components/CourseCard';
import CourseDetail from './pages/CourseDetail';
import Contact from './pages/Contact';
import CourseEnroll from './pages/CourseEntroll';
import Admission from './pages/Admission';
import AdmissionSuccess from './pages/AdmissionSuccess';

function App() {

  return (
    <>
      <Header/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/courses' element={<Courses/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/footer' element={<Footer/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/coursecard' element={<CourseCard/>}/>
        <Route path='/courseEntroll' element={<CourseEnroll/>}/>
        <Route path='/courses/:courseId' element={<CourseDetail/>}/>
        <Route path='/admission/:courseId' element={<Admission/>}/>
        <Route path='/admission-success' element={<AdmissionSuccess/>}/>
        <Route path='/dashboard' element={<ProtectedRoute><Dashboard/></ProtectedRoute>}/>
        <Route path='*' element={<NotFound/>}/>
        
        
      </Routes>
    </>
  )
}

export default App
