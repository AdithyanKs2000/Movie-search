import {useEffect, useState} from "react";
import './App.css'
import search from './search.svg'
import MovieCard from "./movieCard";

const API_URL = 'https://www.omdbapi.com?apikey=e2c7e760'

const App = () => {
    const [movies,setmovies] = useState([]);
    const [searchTerm , setSearchTerm] = useState("");
    
    useEffect(()=>{
        searchMovies();
    },[])

    const searchMovies = async(title)=>{
        try{
        const response = await fetch (`${API_URL}&s=${title}`)
        const data = await response.json()
        setmovies(data.Search || []);
        }
        catch(error){
            <h1>Oops something went wrong</h1>
            setmovies([])
        }
        
    }

    return (
        <div className="app">
            <h1>MovieFlix</h1>
            <div className="search">
                <input
                placeholder="search for movies"
                onChange={(e)=>{setSearchTerm(e.target.value)}}
                value={searchTerm}
                
                />
                <img
                src={search}
                onClick={()=>{searchMovies(searchTerm)}}
                alt="searchicon"
                />
            </div>
           {movies.length > 0 ? (
            <div className="container">
                {movies.map((movie) => (
                    <MovieCard movie={movie} />
                ))}
            </div>
        ) : (
            <div className="empty">
                <h2>No movies found</h2>
            </div>
        )}
        </div>
    );
}

export default App;