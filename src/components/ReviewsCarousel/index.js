// Write your code here

// Write your code here
import {useState} from 'react'
import './index.css'

const ReviewsCarousel = props => {
  const {reviewsList} = props
  const [currentIndex, setCurrentIndex] = useState(0)

  const onClickLeftArrow = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prevIndex => prevIndex - 1)
    }
  }

  const onClickRightArrow = () => {
    if (currentIndex < reviewsList.length - 1) {
      setCurrentIndex(prevIndex => prevIndex + 1)
    }
  }

  const {imgUrl, username, companyName, description} = reviewsList[currentIndex]

  return (
    <div className="app-container">
      <h1 className="heading">Reviews</h1>
      <img src={imgUrl} alt={username} className="image" />
      <div className="carousel-container">
        <button
          type="button"
          data-testid="leftArrow"
          className="arrow-button"
          onClick={onClickLeftArrow}
        >
          <img
            src="https://assets.ccbp.in/frontend/react-js/left-arrow-img.png"
            alt="left arrow"
            className="arrow-button"
          />
        </button>

        <h1 className="person-name">{username}</h1>
        <button
          type="button"
          data-testid="rightArrow"
          className="arrow-button"
          onClick={onClickRightArrow}
        >
          <img
            src="https://assets.ccbp.in/frontend/react-js/right-arrow-img.png"
            alt="right arrow"
            className="arrow-button"
          />
        </button>
      </div>

      <p className="company-name">{companyName}</p>
      <p className="description">{description}</p>
    </div>
  )
}

export default ReviewsCarousel
