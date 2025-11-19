import React,{useState} from 'react'
import '../App.css'
const GenreFilter = ({genres,setselectedGenre}) => {
 

    function handlebutton(e){
        setselectedGenre(e.target.innerText)
    }
  
  return (
    <div className='buttons'>
        {genres.map((genre,index)=>(
            <button key={index} onClick={handlebutton}>{genre}</button>
        ))}
    </div>
  )
}

export default GenreFilter
