import React from 'react'
import Acepet from './Acepet'
import Failed from './Failed'
import NewTask from './NewTask'
import CompleteTask from './CompleteTask'

const TaskList = ({data}) => {
  return (
   <>
    <div id='Tasklist' className='h-[55%] flex items-center justify-start gap-5 flex-nowrap w-full mt-10 overflow-x-auto'>
  {data.tasks.map((elem, idx)=>{
  if(elem.newTask){
    return <NewTask key={idx} data={elem} />
  } else if(elem.completed){
    return <CompleteTask key={idx} data={elem} />
  } else if(elem.failed){
    return <Failed key={idx} data={elem} />
  } else if(elem.active){
    return <Acepet key={idx} data={elem}/>
  }
})}




  
    
    
    
    </div>
   </>
   
  )
}

export default TaskList
