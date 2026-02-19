import React from 'react'

const ResultCard = ({ item }) => {
  return (
    <div className='relative group w-full h-80 rounded-2xl overflow-hidden shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1'>
      
      {item.type === 'photo' && (
        <img
          src={item.src}
          alt=""
          className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 lazyload-loaded'
        />
      )}

      {item.type === 'video' && (
        <video
          autoPlay
          loop
          muted
          className='w-full h-full object-cover'
          src={item.src}
        ></video>
      )}

      
      <div className='absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent'></div>
      
      <h1 className='absolute bottom-4 left-4 right-4 text-white font-semibold text-sm truncate'>
        {item.title}
      </h1>

      <button className='absolute top-3 right-3 bg-purple-600 hover:bg-purple-700 text-white px-3 py-1 rounded-full text-xs shadow-lg transition'>
        Save
      </button>
    </div>
  )
}

export default ResultCard
 