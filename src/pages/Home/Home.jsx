import React from 'react'
import  './Home.css'
import Navbar from '../../components/Navbar/Navbar'
import Hero from '../../assets/hero_banner.jpg'
import HeroT from '../../assets/hero_title.png'
import Play from '../../assets/Play_icon.png'
import Iicon from '../../assets/info_icon.png'
import Titlecard from '../../components/Titlecard/Titlecard'
import Footer from '../../components/Footer/Footer'




const Home = () => {
  return (
    <div className='home'>
      <Navbar/>
    <div className="hero">
      <img src={Hero} className='banner' />
      <div className="heroc">
        <img src={HeroT} className='capimg' />
        <p>Discovering his ties to a secret acient order, a young
          man living in modern Istanbul embarks on a quest to save the
          city from a immortal enemy.
        </p>
        <div className="herobtn">
          <button className='btn'><img src={Play} alt="" />Play</button>
          <button className='btn darkbtn'><img src={Iicon} alt="" />More Info</button>
        </div>
      </div>
    </div>
        <Titlecard/>
        <div className="mcard">
        <Titlecard title={"Blockbuster Movies"} className="mcards"  category={"popular"}/>
        <Titlecard title={"Only on netflix"} className="mcards" category={"top_rated"}/>
        <Titlecard title={"Upcoming"} className="mcards" category={"upcoming"}/>
        {/* <Titlecard title={"Top Pic for You"} category={"now_playing"}/> */}
        </div>
<Footer/>
    </div>
  )
}

export default Home
