import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setActiveTab } from '../REDUX/features/searchSlice'

const Tabs = () => {

  const tabs = ['photos', 'videos']
  const dispatch = useDispatch()
  const activeTab = useSelector((state) => state.search.activeTab)

  return (
    <div className='flex gap-10 p-10 justify-center'>
      {tabs.map((elem) => (
        <button
          key={elem}
          onClick={() => dispatch(setActiveTab(elem))}
          className={`${
            activeTab === elem ? 'bg-blue-700 text-white' : 'bg-gray-400 text-black'
          } px-6 py-3 cursor-pointer rounded-xl uppercase font-medium transition`}
        >
          {elem}
        </button>
      ))}
    </div>
  )
}

export default Tabs
