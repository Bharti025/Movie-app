import React from 'react'
import GenreFilter from './components/GenreFilter'
import Movielist from './components/Movielist';
import './App.css'
const App = () => {
  const genres = [ "Drama", "Crime", "Action", "Fantasy", "Western", "Science Fiction", "Thriller", "War", "Animation", ];
  return (
    <div id="main">
      <h1>Top 15 Movies Of All Time</h1>
      <GenreFilter genres={genres}/>
      <Movielist/>
    </div>
  )
}

export default App
