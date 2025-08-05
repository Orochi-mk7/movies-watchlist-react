import PlusIcon from "../assets/Icon.svg"
import RemoveIcon from "../assets/remove-icon.svg"
import StarIcon from "../assets/star-icon.png"
import LoadingAnimation from "../assets/tube-spinner.svg"
import { useState } from "react"
function Hero(props) {
    const [watchlistData, setWatchlistData ]= useState(JSON.parse(localStorage.getItem("movies")) ? JSON.parse(localStorage.getItem("movies")) : [])

    function handleWatchlistClick(e) {
        if(e.target.closest('.watchlist-btn')) {
            let target = e.target.closest('.watchlist-btn')
            let movie = target.dataset.movie
            //delete watchlist item
            if (watchlistData.includes(movie)) {
                let newWatchlist = watchlistData.filter((item) =>{
                    if (item === movie) return false
                    else return true
                } )
                localStorage.setItem("movies", JSON.stringify(newWatchlist))
                props.isWatchlist && props.getDetailedinfo(newWatchlist)
                setWatchlistData(newWatchlist)
            }
            //add to watchlist
            else {         
                    let movieArray = [...watchlistData]
                    if (!movieArray.includes(movie)) {
                        movieArray.push(movie)
                        localStorage.setItem("movies", JSON.stringify(movieArray))
                        setWatchlistData(movieArray) 
                    }
                    
                
            }
        }
    }
    const moviePostsArr = []
    if (props.resArr) {
    props.resArr.forEach((result) => {
        let rating = result.Ratings[0].Value
        let  displayedRating = rating.split("/")[0]
        let posterAlt = result.Title + " poster"
        let WatchlistIcon = watchlistData.includes(result.Title) ? RemoveIcon : PlusIcon
        moviePostsArr.push(
           
    <div className="flex gap-3 flex-col sm:flex-row justify-center md:gap-6 items-center" key={result.Title}>
                <div className="w-3/4 sm:w-1/4 max-w-[300px]">
                    <img className="mx-auto" src={result.Poster} alt={posterAlt}/>
                </div>
                <div className=" w-3/4 flex flex-col justify-around ">
                    <div className="flex items-center gap-1 justify-center sm:justify-start">
                        <h2 className="text-2xl font-semibold md:text-3xl">{result.Title}</h2>
                        <div className="flex items-center gap-1">
                            <img src={StarIcon} alt="star icon"/>
                            <span>{displayedRating}</span>
                        </div>
                    </div>
                    <div className="flex gap-5 mb-4 mt-6 md:text-lg items-center justify-center sm:justify-start">
                        <p>{result.Runtime}</p>
                        <p>{result.Genre}</p>
                        <div className="flex gap-1 cursor-pointer watchlist-btn flex-wrap"role="button" data-movie={result.Title}
                        tabIndex={0}
                        aria-label={`Add ${result.Title} to watchlist`}
                        onClick={handleWatchlistClick}>
                            <img src={WatchlistIcon} className="watchlist-icon " /> 
                            <span>Watchlist</span>
                        </div>
                    </div>
                    <div className="text-[#6B7280] text-lg md:text-xl">
                        <p>{result.Plot}</p>
                    </div>
                </div>
            </div>
             
        )
    })
}
    return (
        <>
             {props.isLoading && <div className=" flex items-center justify-center" aria-live="polite" role="status">
                            <img className="w-100 mx-auto" src={LoadingAnimation} alt="Loading..." />
                        </div>}
            <main className="flex flex-col gap-7 px-4 py-10">{moviePostsArr}</main>
        </>
    )
}

export default Hero