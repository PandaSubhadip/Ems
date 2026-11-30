import React, { useContext, useState } from "react";
import NewTask from "../TaskList/NewTask";
import { AuthData } from "../../Context/AuthContext";
import { toast } from "react-toastify";

const CreateTask = () => {
 const [userdata,setUserdata] =  useContext (AuthData);



   const [employees, setEmployees] = useState(JSON.parse(localStorage.getItem("employees")) || []);

  const [Tasktitle, setTasktitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");

  const [taskDate, setTaskDate] = useState("");
  const [asignTo, setAsignTo] = useState("");
  const [category, setCategory] = useState("");
 const[task, setTask] = useState({});
  

const handelSubmit = (e) => {
  e.preventDefault();
  const newTask = {
    Tasktitle,
    taskDescription,
    taskDate,
    category,
    active: false,
    failed: false,
    complted: false,
    newTask: true,
  };
  setTask(newTask);
  const updatedEmployees = userdata.employees.map((elem) => {
    if (asignTo.trim().toLowerCase() === elem.firstName.trim().toLowerCase()) {
      return {
        ...elem,
        tasks: [...elem.tasks, newTask],
        taskCounts: {
          ...elem.taskCounts,
          newTask: elem.taskCounts.newTask + 1,
        },
      };
    }
    return elem;
  });
  setUserdata({ ...userdata, employees: updatedEmployees });
  localStorage.setItem("employees", JSON.stringify(updatedEmployees));
  toast.success("Asigend the work to your employee")
  console.log(updatedEmployees);
  setCategory("");
  setTaskDate("");
  setTasktitle("");
  setTaskDescription("");
  setAsignTo("");
};




  return (
    <>
      <div className="bg-[#1e1e1e] p-6 rounded-xl shadow-md shadow-black/10 mt-6 ">
        <h2 className="text-xl font-bold text-gray-100 mb-6">
          Create New Task
        </h2>
        <form
          onSubmit={(e) => {
            handelSubmit(e);
            
          }}
          className="flex flex-wrap w-full items-start justify-between all placeholder-gray"
        >
          <div className="w-1/2">
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Task Title
              </label>
              <input 
              value={Tasktitle}
              onChange={(e)=>{
                 setTasktitle(e.target.value)
              }}

                name="taskTitle"
                className="w-4/5 px-4 py-2 rounded-lg border border-gray-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all"
                type="text"
                placeholder="Make a UI design"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Date
              </label>
              <input
               value={taskDate}
              onChange={(e)=>{
                 setTaskDate(e.target.value)
              }}
                name="taskDate"
                className="w-4/5 px-4 py-2 rounded-lg border border-gray-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all"
                type="date"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Assign To
              </label>
              <input
               value={asignTo}
              onChange={(e)=>{
                 setAsignTo(e.target.value)
              }}
                name="assignTo"
                className="w-4/5 px-4 py-2 rounded-lg border border-gray-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all"
                type="text"
                placeholder="employee name"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Category
              </label>
              <input
               value={category}
              onChange={(e)=>{
                 setCategory(e.target.value)
              }}
                name="category"
                className="w-4/5 px-4 py-2 rounded-lg border border-gray-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all"
                type="text"
                placeholder="design, dev, etc"
                required
              />
            </div>
          </div>

          <div className="w-2/5">
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Description
            </label>
            <textarea
             value={taskDescription}
              onChange={(e)=>{
                 setTaskDescription(e.target.value)
              }}
              name="taskDescription"
              className="w-full px-4 py-2 h-44 rounded-lg border border-gray-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all resize-none"
              required
            />
            <button
              type="submit"
              className="w-full mt-4 bg-emerald-500  hover:bg-emerald-600 text-white font-semibold py-3 rounded-lg transition-all duration-200"
            >
              Create Task
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default CreateTask;
