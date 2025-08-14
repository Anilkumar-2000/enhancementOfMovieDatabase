import './App.css'

import {Switch, Route} from 'react-router-dom'

import Popular from './components/Popular'
import MovieDetails from './components/MovieDetails'
import TopRated from './components/TopRated'
import Header from './components/Header'
import Upcoming from './components/Upcoming'
import SearchedMovies from './components/SearchedMovies'

import {MovieSearchProvider} from './context/MovieSearchContext'

const App = () => (
  <>
    <MovieSearchProvider>
      <Header />
      <Switch>
        <Route exact path="/" component={Popular} />
        <Route exact path="/top-rated" component={TopRated} />
        <Route exact path="/upcoming" component={Upcoming} />
        <Route exact path="/search" component={SearchedMovies} />
        <Route exact path="/movie-details/:id" component={MovieDetails} />
      </Switch>
    </MovieSearchProvider>
  </>
)

export default App
