 import React, { useEffect, useState } from "react"
import { Navigate } from "react-router-dom"
import NavBar from "./NavBar"

function PendingToDos(){
    if(localStorage.getItem("login_user")==null){
        return <Navigate to="/login"/>
    }

    const[pendingToDos,setPendingToDos]=useState([])

    useEffect(()=>{
        async function getPendingTasks(){
            try{
                let user_id=localStorage.getItem("login_user")
                let res=await fetch(`http://localhost:3000/todos?user_id=${user_id}&isCompleted=false`)
                let jsonRes=await res.json()
                setPendingToDos(jsonRes)
            }catch(error){
                console.log(error)
            }
        }
        getPendingTasks()
    },[])

    return(
        <div className="todo-container">
    <NavBar/>
    <h1 className="todo-title">Pending ToDos</h1>

    <ul className="todo-list">
        {
            pendingToDos.length === 0 ? (
                <h2 className="empty-msg">No Pending ToDos</h2>
            ) : (
                pendingToDos.map(item => (
                    <li key={item.id} className="todo-card pending">
                        <h3>{item.task}</h3>
                    </li>
                ))
            )
        }
    </ul>
</div>
    )
}

export default PendingToDos