import './index.css'

import {useHistory, useParams} from 'react-router-dom'

const MovieCard = props => {
  const {movieDetails} = props
  // console.log('movie card', movieDetails)
  const {posterPath, title, id, voteAverage} = movieDetails
  const history = useHistory()
  // const {id} = useParams()

  return (
    <li className="movie-card">
      <img className="movie-poster" src={posterPath} />
      <div>
        <p className="movie-title">{title}</p>
        <p>Rating: {voteAverage}</p>
      </div>
      <button
        type="button"
        className="view-details-btn btn"
        onClick={() => history.push(`/movie-details/${id}`)}
      >
        View Details
      </button>
    </li>
  )
}

export default MovieCard
