import React, { createContext } from 'react'
import { useState } from 'react'
import { getData, SetData } from '../Comp/utils/Localstorage'
import { useEffect } from 'react'


export const AuthData = createContext ()

const AuthContext = ({children}) => {
  const[userdata,setUserdata]= useState('')
   useEffect(()=>{
  //  localStorage.clear()

    const {employees,admin} = getData()
    setUserdata({employees,admin})
   },[SetData()])




  


  return (
    <div>
     <AuthData.Provider value={[userdata,setUserdata]}>
      {children}
     </AuthData.Provider>
     
    </div>
  )
}

export default AuthContext
