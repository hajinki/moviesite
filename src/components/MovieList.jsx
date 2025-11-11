// src/components/MovieList.jsx

import React from 'react'
// 1. MovieCard 컴포넌트를 가져옵니다.
import MovieCard from './MovieCard'

// movies 배열을 prop으로 받습니다.
const MovieList = ({ movies }) => {
  return (
    <div className="movie-list-container">
      <h2>전체 영화 ({movies.length}편)</h2>
      <div className="movie-list">
        {/* 2. 배열을 map 함수로 순회하며 MovieCard를 렌더링합니다. */}
        {movies.map(movie => (
          // React에서 배열 항목을 렌더링할 때는 key prop이 필수입니다.
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  )
}

export default MovieList;