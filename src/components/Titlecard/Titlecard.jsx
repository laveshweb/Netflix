import React, { useEffect, useRef, useState } from 'react'
import './Titlecard.css'
import CardData from '../../assets/cards/cards_data'
import { Link } from 'react-router-dom';

const Titlecard = ({title, category}) => {
  const [apiData , setapidata] = useState([]);
  const  cardsref = useRef();
  
useEffect(() => {
  const container = cardsref.current;
  if (!container) return;

  const handleWheel = (event) => {
    event.preventDefault();
    container.scrollLeft += event.deltaY; // Use deltaY for vertical scroll
  };

  container.addEventListener('wheel', handleWheel, { passive: false });

  return () => {
    container.removeEventListener('wheel', handleWheel);
  };
}, []);
useEffect(() => {
const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmMGFiODZmNjQyOWZjYjlhNTg3ZTdiZDQ0Y2QyODc3MSIsIm5iZiI6MTc0NTc4MzMzOC44MzEsInN1YiI6IjY4MGU4YTJhM2M3MThlOGM1NTM4MGI3YyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.WUwtukv748eoGA2ZzL9-YKPrOWSVcHvFrKeWeP1Ef6Y'
  }
};

fetch(`https://api.themoviedb.org/3/movie/${category?category : "now_playing"}?language=en-US&page=1`, options)
  .then(res => res.json())
  .then(res => setapidata(res.results))
  .catch(err => console.error(err));

  // cardsref.current.addEventListener('wheel', handlewheel)
} , [])
  return (
    
    <div className='Titlecard'>
      <h2>{title?title:" popular on Netflix"}</h2>
      <div className="cardL" ref={cardsref} >
        {apiData.map((card, index)=>{
          return <Link to={`/Player/${card.id}`} className="card" key={index}>
<img src={`https://image.tmdb.org/t/p/w500/`+ card.backdrop_path} alt="" />
<p>{card.original_title}</p>
          </Link>
        })}
      </div>
    </div>
  )
}

export default Titlecard
