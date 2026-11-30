import React, { useContext } from 'react';
import { AuthData } from '../../Context/AuthContext';

const NewTask = ({ data }) => {
  const [userdata, setUserdata] = useContext(AuthData);

  const acceptTask = () => {
    if (!userdata?.employees) return;

    const updatedEmployees = userdata.employees.map((emp) => {
      const hasTask = emp.tasks?.some((t) => t.taskTitle === data.taskTitle);

      if (hasTask) {
        return {
          ...emp,
          tasks: emp.tasks.map((t) =>
            t.taskTitle === data.taskTitle
              ? { ...t, newTask: false, active: true }
              : t
          ),
          taskCounts: {
            ...emp.taskCounts,
            newTask: Math.max(0, emp.taskCounts.newTask - 1),
            active: emp.taskCounts.active + 1,
          },
        };
      }
      return emp;
    });

    setUserdata({ ...userdata, employees: updatedEmployees });
  };

  return (
    <div className='flex-shrink-0 h-full w-[300px] bg-pink-400 rounded-sm p-8'>
      <div className='flex justify-between items-center'>
        <h3 className='bg-red-600 px-3 py-1 rounded text-sm capitalize'>{data.category}</h3>
        <h4 className='text-sm capitalize'>{data.taskDate}</h4>
      </div>
      <h2 className='mt-5 text-2xl font-semibold'>{data.taskTitle}</h2>
      <p className='text-sm mt-2'>{data.taskDescription}</p>
      
      <div className='mt-20'>
        <button
          onClick={acceptTask}
          className='bg-blue-500 hover:bg-green-700 text-white py-2 px-4 rounded-md text-sm transition duration-300'
        >
          Accept Task
        </button>
      </div>
    </div>
  );
};

export default NewTask;
