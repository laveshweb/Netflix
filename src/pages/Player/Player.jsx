import React, { useEffect, useState } from 'react'
import './Player.css'
import backarrow from '../../assets/back_arrow_icon.png'
import { useNavigate, useParams } from 'react-router-dom'

const Player = () => {
  const { id } = useParams();
  const Nav = useNavigate();

  const [apidata, setdata] = useState({
    name: "",
    key: "",
    published_at: "",
    typeof: ""

  })

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmMGFiODZmNjQyOWZjYjlhNTg3ZTdiZDQ0Y2QyODc3MSIsIm5iZiI6MTc0NTc4MzMzOC44MzEsInN1YiI6IjY4MGU4YTJhM2M3MThlOGM1NTM4MGI3YyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.WUwtukv748eoGA2ZzL9-YKPrOWSVcHvFrKeWeP1Ef6Y'
    }
  };
  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-U`, options)
      .then(res => res.json())
      .then(res => setdata(res.results[12]))
      .catch(err => console.error(err));

  }
    , [])



  return (
    <div className='player'>
      <img src={backarrow} alt="" onClick={()=>{Nav(-1)}} />
      <iframe width="90%" height='90%' src={`https://www.youtube.com/embed/${apidata.key}`} title='Trailer'
        frameBorder="0" allowFullScreen></iframe>
      <div className="playerinfo">
        <p>{apidata.published_at.slice(0, 10)}</p>
        <p>{apidata.name}</p>
        <p>{apidata.type}</p>
      </div>
    </div>
  )
}

export default Player
