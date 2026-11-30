import React from "react";
import Header from "../Reusable/Header";

import AllTask from "../Reusable/AllTask";
import CreateTask from "../Reusable/CreateTask";

const AdminDashboard = ({datas}) => {
  return (
    <div className="h-screen w-full flex flex-col bg-gray-950 overflow-hidden p-7 ">

      <Header datas ={datas} />
      <CreateTask/>
     <AllTask/>
      
      
    </div>
  );
};

export default AdminDashboard;
