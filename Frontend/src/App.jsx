import React from 'react';
import { Routes,Route } from 'react-router-dom';
import Start from './Pages/Start';
import Home from './Pages/Home';
import UserLogin from './Pages/UserLogin';
import UserSignup from './Pages/UserSignup';
import CaptainLogin from './Pages/CaptainLogin';
import CaptainSignup from './Pages/CaptainSignup';


 const App = () => {
  

    return(
     
        
        <div>
          <Routes>
          <Route path ='/' element={< Start/>} />
          <Route path ='/home' element={< Home/>} />
          <Route path ='/user-login' element={< UserLogin/>} />
          <Route path ='/user-signup' element={< UserSignup/>} />
          <Route path ='/captain-login' element={< CaptainLogin/>} />
          <Route path ='/captain-signup' element={< CaptainSignup/>} />
        </Routes>
        </div>
       
     
    )
  }
  export default App;