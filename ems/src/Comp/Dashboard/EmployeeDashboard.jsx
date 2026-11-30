import React, { useContext } from 'react';
import Header from '../Reusable/Header';
import TaskListNumber from '../Reusable/TaskListNumber';
import TaskList from '../TaskList/TaskList';
import { AuthData } from '../../Context/AuthContext'; // Adjust path if needed

const EmployeeDashboard = ({ data, datas }) => {
  // 1. Subscribe to AuthData Context
  const [userdata] = useContext(AuthData);

  // 2. Get the live updated employee from Context (falls back to `data` prop on initial load)
  const liveData =
    userdata?.employees?.find((emp) => emp.email === data?.email) || data;

  return (
    <div className='p-10 bg-[#1c1c1c] h-screen'>
      <Header data={liveData} datas={datas} />
      <TaskListNumber data={liveData} />
      <TaskList data={liveData} />
    </div>
  );
};

export default EmployeeDashboard;
