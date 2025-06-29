import React, { useEffect } from 'react'
import Home from './pages/Home/Home'
import Login from './pages/login/Login'
import Player from './pages/Player/Player'
import { Routes , Route, useNavigate} from 'react-router-dom'
import Titlecard from './components/Titlecard/Titlecard'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from './firebase'
import { ToastContainer, toast } from 'react-toastify';


 

const App = () => {
const navigate = useNavigate()

useEffect(()=>{
  onAuthStateChanged(auth , async (user) => {
    if(user){
      console.log("logned in")
      navigate('/')
    }else{
      console.log("logged out")
      navigate('/login')
    }
  })
},[])

  return (
    <div>
      <ToastContainer theme='dark' />
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/player/:id' element={<Player/>}/>
      </Routes>
  
{/* 
      <Login/>
      <Player/> */}
      {/* <Titlecard/> */}

    </div>
  )
}

export default App
