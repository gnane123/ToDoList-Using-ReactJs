import React, { useEffect,useState } from "react"
import { Link } from "react-router-dom"

function DisplayAllToDos(){
    const[todos,setTodos]=useState([])

    useEffect(()=>{
        async function getAllTodo(){
            try{
                let user_id=localStorage.getItem("login_user")
                let res=await fetch(`http://localhost:3000/todos?user_id=${user_id}`)
                let jsonRes=await res.json()
                setTodos(jsonRes)
            }catch(error){
                console.log(error)
            }
        }
        getAllTodo()
    },[todos])

    const onDeleteBtn=async(id)=>{
        try{
            let res=await fetch(`http://localhost:3000/todos/${id}`,{
                method:"DELETE"
            })
            if(res.ok){
                console.log("ToDos Deleted !")
            }else{
                console.log("No ToDos Found")
            }
        }catch(error){
            console.log(error)
        }
    }

    const handleUpdateBtn=async(id)=>{
        try{
            let getData=await fetch(`http://localhost:3000/todos/${id}`)
            let jsonData=await getData.json()
        
            await fetch(`http://localhost:3000/todos/${id}`,{
                method:"PUT",
                headers:{
                    'Content-Type':'application/json'
                },
                body:JSON.stringify({...jsonData,isCompleted:!jsonData.isCompleted})
            })
        }catch(error){
            console.log(error)
        }
    }

    return(
        <div className="todo-list-container">

            {
                todos.length === 0 ? (
                    <h1 className="no-todo-text">No ToDos</h1>
                ) : (
                    todos.map(item=>(
                        <div key={item.id} className="todo-card">

                            <Link 
                                to={`/todo/${item.id}`} 
                                className="todo-link"
                            >
                                <h2 className="todo-task">
                                    {item.task}
                                </h2>
                            </Link>

                            <div className="todo-actions">
                                <button 
                                    className="complete-btn"
                                    onClick={()=>handleUpdateBtn(item.id)}
                                >
                                    {item.isCompleted ? "Completed" : "Mark as Complete"}
                                </button>

                                <button 
                                    className="delete-btn"
                                    onClick={()=>onDeleteBtn(item.id)}
                                >
                                    Delete
                                </button>
                            </div>

                        </div>
                    ))
                )
            }

        </div>
    )
}

export default DisplayAllToDos