import React,{useState,useEffect} from 'react'
import axios from '../../axios'
import YouTube from 'react-youtube'
import {imageUrl,API_KEY} from '../constants/constants'
import './RowPost.css'
function RowPost(props) {
    const [movies, setMovies] = useState([])
    const [UrlId,setUrlId] = useState('')
    useEffect(()=>{
        axios.get(props.url).then((response)=>{
            console.log(response.data)
            setMovies(response.data.results)
        }).catch((error)=>console.log(error))
    },[])
     const opts = {
    height: '390',
    width: '100%',
    playerVars: {
      // https://developers.google.com/youtube/player_parameters
      autoplay: 1,
    },
  };
  const handleMovie = (id) => {
  axios.get(`/movie/${id}/videos?api_key=${API_KEY}&language=en-US`)
    .then((response) => {
      const trailer = response.data.results.find(
        video => video.type === 'Trailer' && video.site === 'YouTube'
      )
      if (trailer) {
        setUrlId(trailer.key)
      } else {
         alert('Sorry, trailer not available for this movie ') 
      }
    })
    .catch((error) => console.log('API Error:', error))
}

    return (
        <div className='row'>
            <h2>{props.title}</h2>
            <div className='posters'>
               {
                movies.map((obj)=>
                    <img onClick={()=>handleMovie(obj.id)} className={props.isSmall ? 'smallPoster' :  'poster'} alt='poster' src={`${imageUrl+obj.backdrop_path}`} />
                )
               }
            </div>
    {UrlId && (
        <div>
           <YouTube videoId={UrlId} opts={opts} />
          <button onClick={() => setUrlId('')}>X Close</button>
        </div>
    )}
        </div>
    )
}

export default RowPost