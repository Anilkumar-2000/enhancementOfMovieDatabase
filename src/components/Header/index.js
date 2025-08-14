import {useContext} from 'react'

import {Link, useHistory, useLocation} from 'react-router-dom'

import {MovieSearchContext} from '../../context/MovieSearchContext'

import './index.css'
const Header = () => {
  const location = useLocation()
  const {searchInput, setSearchInput, getSearchedMovies} =
    useContext(MovieSearchContext)
  const history = useHistory()
  const onChangeSearchHandler = event => {
    setSearchInput(event.target.value)
  }

  const onClickSubmit = event => {
    event.preventDefault()
    getSearchedMovies()
    history.push('/search')
    // console.log('from header', searchInput)
  }

  return (
    <nav className="nav-bar-container">
      <div className="navigation-tabs">
        <div className="header-logo-cont">
          <h1>movieDB</h1>
        </div>
        <Link className="link-element" to={'/'}>
          <h3 className={location.pathname === '/' ? 'active-tab' : ''}>
            Popular
          </h3>
        </Link>
        <Link className="link-element" to={'/top-rated'}>
          <h3
            className={location.pathname === '/top-rated' ? 'active-tab' : ''}
          >
            Top Rated
          </h3>
        </Link>
        <Link className="link-element" to={'/upcoming'}>
          <h3 className={location.pathname === '/upcoming' ? 'active-tab' : ''}>
            Upcoming
          </h3>
        </Link>
      </div>
      <form
        role="textbox"
        onSubmit={onClickSubmit}
        className="search-input-and-button-cont"
      >
        <input
          type="search"
          placeholder="search"
          className="search-input"
          onChange={onChangeSearchHandler}
          value={searchInput}
        />
        <button type="submit" className="search-button">
          Search
        </button>
      </form>
    </nav>
  )
}

export default Header
