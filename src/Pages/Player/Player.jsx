import React, { useEffect, useState } from 'react'
import './Player.css'
import back_arrow_icon from '../../assets/back_arrow_icon.png'
import { useNavigate, useParams } from 'react-router-dom'

const Player =()=>{

    const {id} = useParams();
    const navigate = useNavigate();

    const [apiData, SetApiData]= useState({
        name: "",
        key: "",
        published_at: "",
        typeof: ""
    })

    const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxZTNmNzBjNjQyNTY0ZmJiY2QzOTM4Zjc4NWE4ZjdjZCIsIm5iZiI6MTc3NTc0NDUzOS44MDQ5OTk4LCJzdWIiOiI2OWQ3YjYxYmE2YjVhNWVkZDEyMzU1NWIiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.Y8XPu8_T8uW5EQd3VXHB8Ap1Bprk0Uok2H3h8pN1aAA'
  }
};

useEffect(()=>{
    fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
  .then(res => res.json())
  .then(res => SetApiData(res.results[0]))
  .catch(err => console.error(err));

},[])

    return(
        <div className='player'>
            <img src={back_arrow_icon} alt='' onClick={()=>{navigate(-2)}}/>
            <iframe width='90%' height='90%' src={`https://youtube.com/embed/${apiData.key}`} title='trailer' frameBorder='0' allowFullScreen></iframe>
            <div className="player-info">
                <p>{apiData.published_at.slice(0,10)}</p>
                <p>{apiData.name}</p>
                <p>{apiData.type}</p>
            </div>

        </div>
    )
}
export default Player