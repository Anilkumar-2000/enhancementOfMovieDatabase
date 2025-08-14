/* https://api.themoviedb.org/3/movie/${MOVIE_ID}?api_key=${API_KEY}&language=en-US */

import {useParams, useHistory} from 'react-router-dom'
import {useState, useEffect} from 'react'

import './index.css'

import Loader from 'react-loader-spinner'

const MovieDetails = () => {
  const {id} = useParams()
  const [movieDetails, setMovieDetails] = useState({})
  const [castDetails, setCastDetails] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const navigate = useHistory()
  const getMovieDetails = async () => {
    const API_KEY = '8717114cdaef652c4e49aa6d4b64fb5e'
    const MOVIE_ID = id
    const apiUrl = `https://api.themoviedb.org/3/movie/${MOVIE_ID}?api_key=${API_KEY}&language=en-US`
    const response = await fetch(apiUrl)
    const data = await response.json()
    console.log('movie details', data)

    const formattedMovieDetails = {
      id: data.id,
      title: data.title,
      overView: data.overview,
      posterPath: `https://image.tmdb.org/t/p/w500${data.poster_path}`,
      voteAverage: data.vote_average,
      releaseDate: data.release_date,
      runtime: data.runtime,
      geners: data.geners,
    }
    setIsLoading(false)
    setMovieDetails(formattedMovieDetails)
    console.log(formattedMovieDetails)
  }

  const getCastDetails = async () => {
    const API_KEY = '8717114cdaef652c4e49aa6d4b64fb5e'
    const MOVIE_ID = id
    const apiUrl = `https://api.themoviedb.org/3/movie/${MOVIE_ID}/credits?api_key=${API_KEY}&language=en-US`
    const response = await fetch(apiUrl)
    const data = await response.json()
    // console.log('cast details', data)

    const formattedCastDetails = data.cast.slice(0, 10).map(actor => ({
      id: actor.id,
      name: actor.name,
      character: actor.character,
      profilePath: actor.profile_path
        ? `https://image.tmdb.org/t/p/w185${actor.profile_path}`
        : `http://via.placeholder.com/185x278?text=No+Image`,
    }))

    setCastDetails(formattedCastDetails)
    console.log('cast details', formattedCastDetails)
  }

  useEffect(() => {
    getMovieDetails()
    getCastDetails()
  }, [])

  const renderMovieDetails = () => {
    return (
      <div className="movie-details-main-card-container">
        <div className="movie-details-card-container">
          <img className="movie-details-poster" src={movieDetails.posterPath} />

          <div className="movie-text-details-container">
            <h1>{movieDetails.title}</h1>
            <p>Rating: {movieDetails.voteAverage}</p>
            <p>Release date: {movieDetails.releaseDate}</p>
            <p>Runtime: {movieDetails.runtime}</p>
            <p>{}</p>
            <h4>Overview</h4>
            <p>{movieDetails.overView}</p>
          </div>
        </div>

        <div className="cast-details-container">
          {castDetails.map(eachActor => (
            <div className="cast-contaniner">
              <img className="cast-image" src={eachActor.profilePath} />
              <div className="cast-text-details">
                <h3>{eachActor.name}</h3>
                <p>{eachActor.character}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="home-naviagate-btn-container">
          <button type="button" onClick={() => navigate.push('/')}>
            back to Home
          </button>
        </div>
      </div>
    )
  }

  const renderLoader = () => (
    <div className="loader-container">
      <Loader color="red" type="ThreeDots" size={60} />
    </div>
  )

  return (
    <div className="movie-details-container">
      {isLoading ? renderLoader() : renderMovieDetails()}
    </div>
  )
}

export default MovieDetails
