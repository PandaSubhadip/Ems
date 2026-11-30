import { useContext, useEffect, useState } from 'react'
import './App.css'
import Login from './Comp/auth/Login'
import EmployeeDashboard from './Comp/Dashboard/EmployeeDashboard'
import AdminDashboard from './Comp/Dashboard/AdminDashboard'
import AuthContext, { AuthData } from './Context/AuthContext'
import { toast } from 'react-toastify';

function App() {
  const [loginuser, setLoginuser] = useState(null)
  const [user, setUser] = useState("")

  let [userdata,setUserdata] = useContext(AuthData);

useEffect (()=>{
  const logedInUser = localStorage.setItem('logedInUser', JSON.stringify({ role: "admin", data: null }))

  if(logedInUser){
   const userData= JSON.parse(logedInUser)
   setUser(userData.role)
   setLoginuser(userData.data)
  }

},[])

const handelLogin = (email, password) => {
  if (userdata) {
    if (userdata.admin.find((e) => e.email === email && e.password === password)) {
      localStorage.setItem('logedInUser', JSON.stringify({ role: "admin"   }))
      setUser("admin")
    } else {
      const employee = userdata.employees.find((e) => e.email === email && e.password === password)
      if (employee) {
        localStorage.setItem('logedInUser', JSON.stringify({ role: "employee",data: employee  }))
        setLoginuser(employee)
        setUser("employee")
        toast.success("Login Sucessfull ")
      } else {
        alert("Invalid Credentials");
        toast.error("Invalid Credentials")
       
      }
    }
  } else {
    console.log("Invalid credentials")
  }



 }

 

  return (
    <>
    {!user ?   <Login handelLogin={handelLogin}/>: null}
   
{user === "admin" ? <AdminDashboard datas={setUser} /> : (user === "employee" ? <EmployeeDashboard data={loginuser}  datas={setUser} /> : null)}

    
     
    </>
  )
}

export default App
