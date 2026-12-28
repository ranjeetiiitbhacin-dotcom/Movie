import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const[search,setSearch]=useState("")
  const[movies,setmovies]=useState([])
  const[loading,setloading]=useState(false)

  useEffect( ()=>{
    if(!search){
      setmovies([])
      return 
    }

  const fetchMovies=async()=>{
    setloading(true)
  
try{

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

  const response=await fetch(
    `https://www.omdbapi.com/?s=${encodeURIComponent(search)}&apikey=${API_KEY}`
  )
  const data=await response.json();
  if(data.Response==="True"){
setmovies(data.Search)
  }else{
    setmovies([])
  }

}
catch(error){
  console.log(error);
  setmovies([])
}finally{
  setloading(false);
}
  
  }
  fetchMovies();

  },[search] )


  const handleSearch=()=>{
    console.log(search);
    
  }
  return (
    <>
     <div className='bg-amber-200  flex flex-col  justify-center' id="maindiv">
      <h1 className='flex justify-center p-2 h-20'>Get All of Your Intrests : </h1>
      <div className='flex justify-end'id="input">
        <input 
      className='flex justify-center w-40 h-10'
      type="text"
      placeholder='Search Here'
      value={search}
      onChange={ (e)=> setSearch(e.target.value) }
      />
      <button onClick={handleSearch} >
        Search
      </button>
      </div>
     </div>
     <div>
      {loading && <p>Loading....</p>}
      { movies.map( (movie)=>(
          <div key={movie.imdbID}>
            <h3>{movie.Title}</h3>
            <p>{movie.Year}</p>
            <img src={movie.Poster} alt={movie.Title} width="150" />
          </div>
      ) ) }
     </div>
    </>
  )
}

export default App
