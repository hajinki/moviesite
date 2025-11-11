// src/App.jsx

import Header from './components/Header'
import MovieList from './components/MovieList'
import Footer from './components/Footer'
import movies from './data.js'
import './App.css'

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        {/* MovieList 컴포넌트에 영화 데이터 배열을 prop으로 전달 */}
        <MovieList movies={movies} />  {/* 💡 사용 구문 제거 */}
      </main>
      <Footer />
    </div>
  )
}

export default App