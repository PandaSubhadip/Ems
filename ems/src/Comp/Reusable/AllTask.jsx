import React, { useContext } from 'react'
import AuthContext, { AuthData } from '../../Context/AuthContext'

const AllTask = () => {

const [userdata,setUserdata] =  useContext(AuthData);


  return (
    <div className='bg-[#1c1c1c] p-5 mt-5 rounded  h-50 '>
    <div className='bg-red-400 py-2 px-4 flex justify-between rounded mb-2'>
    <h2 className='w-1/5 text-white'>Name Employee</h2>
    <h3 className='w-1/5 text-white'>New Task</h3>
    <h3 className='w-1/5 text-white'>Active Task</h3>
    <h5 className='w-1/5 text-white'>Complted Task</h5>
    <h5 className='w-1/5 text-white'>Failed</h5>

    </div>
   
     <div className='h-[60%] overflow-auto'>
      {userdata.employees.map((elem, idx)=>{
      return  <div key={idx} className='border-2 border-emerald-500 py-2 px-4 flex justify-between rounded mb-2'>
    <h2 className='text-lg font-medium w-1/5 text-white'>{elem.firstName}</h2>
    <h3 className='text-lg font-medium w-1/5 text-blue-700'>{elem.taskCounts.newTask}</h3>
    <h3 className='text-lg font-medium w-1/5 text-yellow-400'>{elem.taskCounts.active}</h3>
    <h5 className='text-lg font-medium w-1/5 text-green-400'>{elem.taskCounts.completed}</h5>
    <h5 className='text-lg font-medium w-1/5 text-red-600'>{elem.taskCounts.failed}</h5>

    </div>
    
   
    
    })}
   
     </div>
      
    </div>
  )
}

export default AllTask
