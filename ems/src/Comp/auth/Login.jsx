import React from 'react'
import { useState } from 'react';

const Login = ({handelLogin}) => {
  const [Email, setEmail]= useState('')
  const [Password, setPassword]= useState('')

    let submithandeler = (e)=>{
        
      // console.log(handelLogin);
       e.preventDefault();
     handelLogin(Email,Password)
     
      
       setEmail ("");
       setPassword("");

    }
  return (
    <div className='flex items-center justify-center  h-screen w-screen '>
    <div className='border-2 border-emerald-600 p-20 rounded-4xl'>
     <form    onSubmit={(e)=>submithandeler(e)}  
     autoComplete='off'
     className='flex flex-col items-center justify-center '>
        <input 
        value={Email}
        onChange={(e)=>{
          setEmail(e.target.value)
        }}
        className=' text-white outline-none bg-transparent border-2 border-emerald-600 rounded-full py-3 px-5 text-2xl placeholder:text-gray-400'  type='email' placeholder='Enter your Email'/>
        <input 
         value={Password}
        onChange={(e)=>{
          setPassword(e.target.value)
          
          
        }
        
        }
        
         
         className=' text-white outline-none bg-transparent border-2  border-emerald-600 rounded-full py-3 px-5 text-2xl placeholder:text-gray-400 mt-4' type='password' placeholder='Enter your Password'/>
     <button  className=' mt-10 text-white outline-none  border-none bg-emerald-600 rounded-full pr-29 pl-29 py-3 px-5 text-2xl font-bold  placeholder:text-white uppercase'>Log in</button>
     </form>
    </div>
      
    </div>
  )
}

export default Login
