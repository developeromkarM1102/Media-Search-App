import React from 'react'
import './app.css'
import SearchBar from './components/SearchBar'
import Tabs from './components/Tabs'
import ResultGrid from './components/ResultGrid'

const App = () => {
  return (
    <div className='min-h-screen w-full bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white flex flex-col items-center relative'>
      <div className='absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-purple-600/20 blur-[150px] rounded-full pointer-events-none'></div>
        <h1 className='text-4xl font-bold mb-0 mt-5'>Media Search App</h1>

      <div className='w-full max-w-7xl px-6 pt-10 relative z-10'>
        <SearchBar />
      </div>

      <div className='w-full max-w-7xl px-6 mt-8 relative z-10'>
        <Tabs />
      </div>

      <div className='w-full max-w-7xl px-6 mt-10 pb-10 flex-1 overflow-hidden relative z-10'>
        <ResultGrid />
      </div>

    </div>
  )
}

export default App
