import React, { useContext } from 'react';
import { AuthData } from '../../Context/AuthContext';

const CompleteTask = ({ data }) => {
  const [userdata, setUserdata] = useContext(AuthData);

  const MarkasComplete = () => {
    // 1. Prevent double-counting if the task is already completed
    if (!userdata?.employees || data.completed) return;

    const updatedEmployees = userdata.employees.map((emp) => {
      const hasTask = emp.tasks?.some((t) => t.taskTitle === data.taskTitle);

      if (hasTask) {
        return {
          ...emp,
          tasks: emp.tasks.map((t) =>
            t.taskTitle === data.taskTitle
              ? {
                  ...t,
                  active: false,
                  newTask: false,
                  failed: false,
                  completed: true,
                }
              : t
          ),
          taskCounts: {
            ...emp.taskCounts,
            // 2. Subtract from active (not newTask) and add to completed
            active: Math.max(0, emp.taskCounts.active - 1),
            completed: emp.taskCounts.completed + 1,
          },
        };
      }
      return emp;
    });

    setUserdata({ ...userdata, employees: updatedEmployees });
  };

  return (
    <div className='flex-shrink-0 h-full w-[300px] bg-green-400 rounded-sm p-8'>
      <div className='flex justify-between items-center'>
        <h3 className='bg-red-600 px-3 py-1 rounded text-sm capitalize'>{data.category}</h3>
        <h4 className='text-sm capitalize'>{data.taskDate}</h4>
      </div>
      <h2 className='mt-5 text-2xl font-semibold'>{data.taskTitle}</h2>
      <p className='text-sm mt-2'>{data.taskDescription}</p>
      <div className='mt-20'>
        <button
          onClick={MarkasComplete}
          disabled={data.completed}
          className='bg-yellow-400 hover:bg-green-700 disabled:opacity-60 text-white py-2 px-4 rounded-md text-sm transition duration-300'
        >
          {data.completed ? 'Completed' : 'Mark As Completed'}
        </button>
      </div>
    </div>
  );
};

export default CompleteTask;
