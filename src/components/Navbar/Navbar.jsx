import React, { useEffect , useRef} from 'react'
import './Navbar.css'
import Logo from '../../assets/logo.png'
import Search from '../../assets/search_icon.svg'
import Bell from '../../assets/bell_icon.svg'
import Profile from '../../assets/user.png'
import Cart from '../../assets/caret_icon.svg'
import { logout } from '../../firebase'



const Navbar = () => {
  
  const navRef = useRef();

  useEffect(()=>{
    window.addEventListener('scroll', () => {
      if(window.scrollY >=80){
        navRef.current.classList.add('navdark')
      }else{
         navRef.current.classList.remove('navdark')
      }
    })
  },[])
  return (
    <div ref={navRef} className='navbar'>
   <div className="Navl">
    <img src={Logo} alt="" />
    <ul>
    <li>Home</li>
    <li>Tv Shows</li>
    <li>Movies</li>
    <li>New & Popular</li>
    <li>My List</li>
    <li>Browse by languages</li>
    </ul>
   </div>
   <div className="Navr">
    {/* <input type="search" className='SB' placeholder='Enter you Movie...'/> */}
    <img src={Search} alt='Serach_icon' className='icons' />
    
    <p>Children</p>
    <img src={Bell} className='icons2' alt='bell_icon'  />
    <div className="Navp">
    <img src={Profile} className='profile' alt='bell_icon'  />
    <div className="DD">
      <p onClick={() =>{
        logout()
      }}>Sign Out</p>
    </div>
    </div>

   </div>
    </div>
  )
}

export default Navbar
