import React from 'react'
import Register from './Components/Register'
import Login from './Components/Login'
import AddToDo from './Components/AddToDo'
import CompletedToDos from './Components/CompletedToDos'
import PendingToDos from './Components/PendingToDos'
import NoPageFound from './Components/NoPageFound'
import { Routes,Route } from 'react-router-dom'
import NavBar from './Components/NavBar'
import SingleToDo from './Components/SingleToDo'
 function App(){
  return(
    // <div>
    //   {/* <AddToDo/> */}
    //   {/* <Register/> */}
    //   {/* <Login/> */}
    //   <CompletedToDos/>
    //   {/* <PendingToDos/> */}
      
    // </div>
    <>
     
    <Routes>
    <Route path="/todo/:id" element={<SingleToDo/>}/>
    <Route path="/" element={<AddToDo/>}/>
    <Route path="/login" element={<Login/>}/>
    <Route path="/register" element={<Register/>}/>
    <Route path="/pendingToDos" element={<PendingToDos/>}/>
    <Route path="/completedToDos" element={<CompletedToDos/>}/>
    <Route path="*" element={<NoPageFound/>}/>
    </Routes>
   </>
  )
 }
 export default App