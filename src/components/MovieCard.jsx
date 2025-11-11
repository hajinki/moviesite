// src/components/MovieCard.jsx

import React from 'react'

// movie 객체를 prop으로 받습니다.
const MovieCard = ({ movie }) => {
  // 구조 분해 할당을 통해 movie 객체에서 필요한 정보를 꺼냅니다.
  const { title, year, posterUrl, rating, summary } = movie

  return (
    <div className="movie-card">
      <img src={posterUrl} alt={title} className="movie-poster" />
      <div className="movie-info">
        <h3 className="movie-title">{title} ({year})</h3>
        <p className="movie-rating">⭐ 평점: {rating}</p>
        <p className="movie-summary">{summary}</p>
      </div>
    </div>
  )
}

export default MovieCard;