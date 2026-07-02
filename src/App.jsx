import MainCard from "./components/MainCard";
import Nav from "./components/Nav";
import './App.css'
import { createContext, useEffect, useState } from "react";
import EmptyState from "./components/EmptyState";
import ErrorHandling from "./components/ErrorHandling";
export default function App(){
    const key = import.meta.env.VITE_OMDB_API;
    const [searchMovie,setSearchMovie] = useState(null)
    const [loading,setLoading] = useState(false)
    const [error,setError] = useState(false)
    let movieDetails = async (movie) =>{
        try{
            setLoading(true)
            setError(false)
            let data = await fetch(`http://www.omdbapi.com/?apikey=${key}&t=${movie}`)
            let response = await data.json()
            // console.log(response)
            if(response.Response === 'False'){
                setError(response.Error)
                setSearchMovie(null)
                return;
            }
            setSearchMovie(response)
        }catch(err){
            setError(err.message);
        }finally{
            setLoading(false)
        }
    }
    return(
        <div>
            <Nav setMovie={movieDetails}/>
            <div className="mainSection">
                {
                    loading ? (
                        <h3 className="loading">Loading...</h3>
                    ):error?(
                        <ErrorHandling err={error} />
                    ):searchMovie?(
                        <MainCard details={searchMovie} />
                    ):(
                        <EmptyState />
                    )
                }
            </div>
        </div>
    )
}