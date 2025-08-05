import Bg from "../assets/SL-121019-25870-28.jpg"

function Header(props) {
    
    return (
        
        <header 
        style={{ backgroundImage: `url(${Bg})` }}
        className="bg-cover bg-center h-1/4 text-white flex items-center justify-around px-2 min-h-[100px]">
            <h1 className="text-3xl md:text-4xl">{props.isWatchlist ? "Watchlist" : "Find your movie"}</h1>
            <button className="bg-black border-2 py-2 px-3 rounded-full text-sm cursor-pointer md:py-3 md:px-5 md:text-lg xl:mt-0 mt-2"
            onClick={props.handleWatchlist}
            >{props.isWatchlist ? "Search Movies" :"Watchlist"}</button>            
        </header>
    )
}

export default Header