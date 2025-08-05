import { FaSearch } from "react-icons/fa"
import { useState } from "react"
function Input(props) {
    const [input, setInput] = useState('')

    function handleSubmit() {
        props.handleLoading()
        props.handleSearch(input)
    }
    return(
        <section style={{
         top: 'clamp(100px, 25vh, )'
        }} className="absolute left-1/2 top-1/4 translate-x-[-50%] translate-y-[-50%] w-[80%] max-w-[1000px]
        flex items-center justify-center z-10 border border-gray-300 bg-white rounded-xl">
            <div className="w-3/4 flex items-center  rounded-l-xl bg-white px-3">
                <FaSearch className="text-gray-400 mr-2"/>
                <input type="text" className="w-full py-2 outline-none" placeholder="Godzilla" value={input} 
                onChange={(e) => setInput(e.target.value)}
                />
            </div>
            <button className="w-1/4 bg-gray-300 py-2 rounded-r-xl cursor-pointer" onClick={handleSubmit}>Search</button>
        </section>
    )
}

export default Input