import {useState, useEffect, useRef} from 'react'

import './index.css'

const Pagination = props => {
  const {apiCallBack, totalPages} = props

  const [pageNo, setPageNo] = useState(1)
  const isInitialRender = useRef(true)

  useEffect(() => {
    if (isInitialRender.current) {
      console.log('First render', isInitialRender.current)
      isInitialRender.current = false

      return
    }

    apiCallBack(pageNo)
  }, [pageNo])

  const prevPage = () => {
    if (pageNo > 1) {
      setPageNo(prevPageNo => prevPageNo - 1)
    }
  }

  const nextPage = () => {
    if (pageNo < totalPages) {
      setPageNo(prevPageNo => prevPageNo + 1)
    }
  }

  return (
    <div className="pagination-buttons-container">
      <button type="button" className="prev-btn btn" onClick={prevPage}>
        Prev
      </button>
      <p>{pageNo}</p>
      <button type="button" className="next-btn btn" onClick={nextPage}>
        Next
      </button>
    </div>
  )
}

export default Pagination
