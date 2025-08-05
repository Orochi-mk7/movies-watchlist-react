import Header from './components/Header.jsx'
import Input from './components/Input.jsx'
import Hero from './components/Hero.jsx'
import PlusIcon from "./assets/Icon.svg"
import { useState, useEffect } from 'react'

function App() {
  const [resArr, setResArr] = useState([])
  const [isWatchlist, setIsWatchlist] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

useEffect(()=> {
  if(isWatchlist) {
    let movieData = JSON.parse(localStorage.getItem("movies"))
    console.log(movieData)
    setIsLoading(true)
    getDetailedinfo(movieData)
  }
  else {
    setResArr([])
  }
}, [isWatchlist])

  function handleWatchlist() {
    setIsWatchlist(prev => !prev)
  }

  function handleLoading() {
    setIsLoading(true)
  }


 async function handleSearch(search) {
    try {
      const res = await fetch(`https://www.omdbapi.com/?i=tt3896198&apikey=729e5f49&s=${search}`);
      const data = await res.json()
      data.Search ? getDetailedinfo(data.Search) : (setIsLoading(false), alert('unable to find data'))
    }
    catch (error) {
      console.log('Error', error)
    }
 }

async function getDetailedinfo(items) {
  if (items.error) return undefined
  

  try {
      const fetchDetails = items.map(async (element) => {
      let title = element.Title ? element.Title : element
      const res = await fetch(`https://www.omdbapi.com/?i=tt3896198&apikey=729e5f49&t=${title}`);
      const data = await res.json();
  

  if(
      data.Poster &&
      data.Title &&
      data.Ratings?.[0]?.Value &&
      data.Runtime &&
      data.Genre
  ) {
    return data
  }

  return null })
  
  const movieArr = (await Promise.all(fetchDetails)).filter(Boolean)

  const uniqueMovies = [];
  const titlesSeen = new Set();

  movieArr.forEach(movie => {
    if (!titlesSeen.has(movie.Title)) {
        titlesSeen.add(movie.Title);
        uniqueMovies.push(movie);
      }
  })
  setResArr(uniqueMovies)
  setIsLoading(false)
  
  } catch (error) {
    console.error("Error getting detailed info:", error);
  }
 }
 let test = isWatchlist && resArr.length!== 0
 console.log(test)
  return (
    <>
      <Header handleWatchlist={handleWatchlist} isWatchlist={isWatchlist}/>
      {!isWatchlist && <Input handleSearch={handleSearch} handleLoading={handleLoading}/>}
      <div className='flex flex-col h-[75vh]'>
        { resArr.length!== 0 || isLoading? <Hero resArr={resArr} isWatchlist={isWatchlist} getDetailedinfo={getDetailedinfo} isLoading={isLoading}/> :     
          <div className='flex justify-center items-center h-[60vh] text-lg text-gray-500 gap-2'><span>Search for a movie!</span>{isWatchlist && <button
          onClick={handleWatchlist}
          ><img 
          src={PlusIcon} alt='plus icon'className='cursor-pointer'
          /></button>}</div>
        }
        <footer className="bg-black py-10 text-center mt-5 text-white mt-auto">
                  <p className='md:text-xl'>Made by: <span className="font-semibold">Mohammed AL Khayyat</span></p>
        </footer>
      </div>
    </>
  )
}

export default App
