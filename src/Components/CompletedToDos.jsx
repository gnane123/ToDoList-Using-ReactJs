 import React, { useEffect, useState } from "react"
import NavBar from "./NavBar"
import { Navigate } from "react-router-dom"

function CompletedToDos(){
    if(localStorage.getItem("login_user")==null){
        return <Navigate to="/login"/>
    }

    const[completedToDos,setCompletedToDos]=useState([])

    useEffect(()=>{
        async function getCompletedTasks(){
            try{
                let user_id=localStorage.getItem("login_user")
                let res=await fetch(`http://localhost:3000/todos?user_id=${user_id}&isCompleted=true`)
                let jsonRes=await res.json()
                setCompletedToDos(jsonRes)
            }catch(error){
                console.log(error)
            }
        }
        getCompletedTasks()
    },[])

    return(
        <div className="todo-container">
    <NavBar/>
    <h1 className="todo-title">Completed ToDos</h1>

    <ul className="todo-list">
        {
            completedToDos.length === 0 ? (
                <h2 className="empty-msg">No Completed ToDos</h2>
            ) : (
                completedToDos.map(item => (
                    <li key={item.id} className="todo-card completed">
                        <h3>{item.task}</h3>
                    </li>
                ))
            )
        }
    </ul>
</div>
    )
}

export default CompletedToDos