import React from 'react'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { setQuery } from '../REDUX/features/searchSlice'

const SearchBar = () => {

  const [text, settext] = useState("")

  const dispatch = useDispatch()


  const handleSubmit = (e) => {
    e.preventDefault()

    dispatch(setQuery(text))

    settext('')
  }

  return (
    <div>
      <form onSubmit={(e) => {
        handleSubmit(e)
      }} className="flex items-center justify-center gap-2 mt-6">
        <input
          value={text}
          onChange={(e) => {
            settext(e.target.value)
          }}
          type="text"
          placeholder="Search Anything..."
          className="w-72 px-4 py-2 border border-gray-300 rounded-xl 
               focus:outline-none focus:ring-2 focus:ring-blue-500 
               focus:border-transparent transition duration-200"
        />
        <button
          type="submit"
          className="px-5 py-2 bg-blue-600 text-white font-medium 
               rounded-xl hover:bg-blue-700 
               active:scale-95 transition duration-200"
        >
          Search
        </button>
      </form>

    </div>
  )
}

export default SearchBar
