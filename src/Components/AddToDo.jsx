 import React, { useState } from "react"
import DisplayAllToDos from "./DisplayAllToDos"
import NavBar from "./NavBar"
import { Navigate } from "react-router-dom"

function AddToDo(){
    if(localStorage.getItem("login_user")==null){
        return <Navigate to="/login"/>
    }

    const[task,setTask]=useState("")

    const onHandleInput=(event)=>{
        setTask(event.target.value)
    }

    const onAddBtn=async ()=>{
        try{
            let date=new Date()
            let res=await fetch("http://localhost:3000/todos",{
                method:"POST",
                headers:{
                     'Content-Type':'json/application'
                },
                body:JSON.stringify({
                    task,
                    isCompleted:false,
                    date:date.toLocaleString(),
                    user_id:localStorage.getItem("login_user")
                })
            })
            if(res.ok){
                console.log("todos add!")
            }
        }catch(error){
            console.log(error)
        }
    }

    return(
        <div className="todo-container">
            <NavBar/>

            <div className="todo-input-section">
                <input 
                    type="text" 
                    className="todo-input"
                    placeholder="Enter your task..."
                    onChange={onHandleInput}
                />

                <button 
                    className="add-btn"
                    onClick={onAddBtn}
                >
                    Add
                </button>
            </div>

            <div className="todo-list-section">
                <DisplayAllToDos/>
            </div>
        </div>
    )
}

export default AddToDo