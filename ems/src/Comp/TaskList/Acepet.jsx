import React, { useContext } from 'react';
import { AuthData } from '../../Context/AuthContext';

const Acepet = ({ data }) => {
  const [userdata, setUserdata] = useContext(AuthData);

  const handleTaskUpdate = (status) => {
    if (!userdata?.employees) return;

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
                  completed: status === 'completed',
                  failed: status === 'failed',
                }
              : t
          ),
          taskCounts: {
            ...emp.taskCounts,
            active: Math.max(0, emp.taskCounts.active - 1),
            completed:
              status === 'completed'
                ? emp.taskCounts.completed + 1
                : emp.taskCounts.completed,
            failed:
              status === 'failed'
                ? emp.taskCounts.failed + 1
                : emp.taskCounts.failed,
          },
        };
      }
      return emp;
    });

    setUserdata({ ...userdata, employees: updatedEmployees });
  };

  return (
    <div className='flex-shrink-0 h-full w-[300px] bg-amber-400 rounded-sm p-8'>
      <div className='flex justify-between items-center'>
        <h3 className='bg-red-600 px-3 py-1 rounded text-sm capitalize'>{data.category}</h3>
        <h4 className='text-sm capitalize'>{data.taskDate}</h4>
      </div>
      <h2 className='mt-5 text-2xl font-semibold'>{data.taskTitle}</h2>
      <p className='text-sm mt-2'>{data.taskDescription}</p>

      <div className='flex justify-between mt-20 gap-4'>
        <button
          onClick={() => handleTaskUpdate('completed')}
          className='bg-green-500 hover:bg-green-700 text-white py-2 px-4 rounded-md text-sm transition duration-300'
        >
          Mark As Completed
        </button>
        <button
          onClick={() => handleTaskUpdate('failed')}
          className='bg-orange-500 hover:bg-orange-700 text-white py-2 px-4 rounded-md text-sm transition duration-300'
        >
          Mark As Failed
        </button>
      </div>
    </div>
  );
};

export default Acepet;
