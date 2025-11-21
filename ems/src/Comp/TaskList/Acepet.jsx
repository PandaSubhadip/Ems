import React from 'react'

const Acepet = ({data}) => {
  return (
    <div className=' flex-shrink-0 h-full w-[300px] bg-amber-400 rounded-sm  p-8'>
    <div className='flex justify-between items-center'>
      <h3 className='bg-red-600 px-3 py-1 rounded text-sm capitalize'>{data.category}</h3>
      <h4 className='text-sm capitalize'>{data.taskDate}</h4>
    </div>
    <h2 className='mt-5 text-2xl font-semibold'>{data.taskTitle}</h2>
    <p className='text-sm mt-2'>
      {data.taskDescription}
    </p>
  <div className='flex justify-between mt-20 gap-4'>
  <button className='bg-green-500 hover:bg-green-700 text-white py-2 px-4 rounded-md text-sm transition duration-300'>
    Mark As Completed
  </button>
  <button className='bg-orange-500 hover:bg-orange-700 text-white py-2 px-4 rounded-md text-sm transition duration-300'>
    Mark As Failed
  </button>
</div>


    </div>
  )
}

export default Acepet
