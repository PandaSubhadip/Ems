import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';

const Header = ({ data ,datas}) => {
  

  const logOutUser = () =>{
    localStorage.setItem("logedInUser"," ")
    toast.success("Loged Out successful")
    
    datas(null);
    
  }

 
  return (
    <div className='flex items-end justify-between'>
      <h1 className='text-2xl  text-white font-medium'>Hello <br/>
      <span className='text-3xl  text-white font-semibold'> {data && data.firstName ? data.firstName : "Admin"}
👋🏻</span>
    </h1>
      <button onClick={logOutUser} className ='bg-red-500 text-white px-5 py-2 rounded-sm text-lg font-medium'>Log Out</button>
    </div>
  )
}

export default Header
