import React from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import AuthContext from './Context/AuthContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
   
    <AuthContext>
     <App />
  
  <ToastContainer position="top-right" autoClose={3000} />

    </AuthContext>
  </StrictMode>,
)
