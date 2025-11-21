import React from 'react'

const CompleteTask = ({data}) => {
  return (
  <div className=' flex-shrink-0 h-full w-[300px]  bg-green-400 rounded-sm  p-8'>
    <div className='flex justify-between items-center'>
      <h3 className='bg-red-600 px-3 py-1 rounded text-sm capitalize'>{data.category}</h3>
      <h4 className='text-sm capitalize'>{data.taskDate}</h4>
    </div>
    <h2 className='mt-5 text-2xl font-semibold'>{data.taskTitle}</h2>
    <p className='text-sm mt-2'>
     {data.taskDescription}
    </p>
    <div className='mt-20'>
      <button className='bg-yellow-400 hover:bg-green-700 text-white py-2 px-4 rounded-md text-sm transition duration-300'> 
      Mark As Completed</button>
    </div>
    </div>
  )
}

export default CompleteTask
