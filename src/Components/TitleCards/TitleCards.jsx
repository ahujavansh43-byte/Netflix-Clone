import React, { useEffect, useRef, useState } from 'react'
import './TitleCards.css'
import cards_data from '../../assets/Cards/Cards_data'
import { Link } from 'react-router-dom'



const TitleCards =({title, category})=>{
     
    const [apiData, setApiData] = useState([]);
    const cardsRef = useRef();

    const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxZTNmNzBjNjQyNTY0ZmJiY2QzOTM4Zjc4NWE4ZjdjZCIsIm5iZiI6MTc3NTc0NDUzOS44MDQ5OTk4LCJzdWIiOiI2OWQ3YjYxYmE2YjVhNWVkZDEyMzU1NWIiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.Y8XPu8_T8uW5EQd3VXHB8Ap1Bprk0Uok2H3h8pN1aAA'
  }
};



const handleWheel =(event)=>{
    event.preventDefault();

    cardsRef.current.scrollLeft += event.deltaY;
}
useEffect(()=>{

    fetch(`https://api.themoviedb.org/3/movie/${category?category:"now_playing"}?language=en-US&page=1`, options)
  .then(res => res.json())
  .then(res => setApiData(res.results))
  .catch(err => console.error(err));

    cardsRef.current.addEventListener('wheel',handleWheel);
},[])

    return(
    <div className='title-cards'>
       <h2>{title?title:"Popular on Netflix"}</h2>
       <div className="card-list" ref={cardsRef}>
          {apiData.map((card, index)=>{
              return <Link to={`/player/${card.id}`}className='card' key={index}>
                <img src={`https://image.tmdb.org/t/p/w500`+card.backdrop_path}alt=''/>
                <p>{card.original_title}</p>
              </Link>
          })}
       </div>
    </div>)
}

export default TitleCards;