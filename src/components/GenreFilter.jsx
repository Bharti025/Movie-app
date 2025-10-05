import React from 'react'

const GenreFilter = ({genres}) => {
  const handleClick=(item)=>{
    console.log(`Filtering by ${genres[item]}`);
  }
  return (
    <div className='genre-filter'>
      <h1>Filter By Genre</h1>
      <div className='buttons'>
      {genres.map((item,key)=>
        <button onClick={()=>handleClick(key)} key={key}>{item}</button>
      )}
         
      </div>
    </div>
  )
}

export default GenreFilter
