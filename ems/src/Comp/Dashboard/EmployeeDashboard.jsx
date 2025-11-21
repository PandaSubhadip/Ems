import React from 'react'
import Header from '../Reusable/Header'
import TaskListNumber from '../Reusable/TaskListNumber'
import TaskList from '../TaskList/TaskList'

const EmployeeDashboard = ({data,datas}) => {
  return (
    
    <div className='p-10 bg-[#1c1c1c] h-screen'>

      <Header data={data}  datas ={datas}/>
     
      <TaskListNumber data={data}/>
      <TaskList data={data}/>
    </div>
  )
}

export default EmployeeDashboard
