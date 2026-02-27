import React, { useEffect, useState } from 'react'
import NavBar from './NavBar'
import { useParams } from 'react-router-dom'

function SingleToDo(){
    const{id}=useParams()
    const[data,setData]=useState({})

    useEffect(()=>{
        async function getSingleData(){
            try{
                let res=await fetch(`http://localhost:3000/todos/${id}`)
                let jsonRes=await res.json()
                setData(jsonRes)
            }catch(error){
                console.log(error)
            }
        }
        getSingleData()
    },[id])

    const onUpdateBtn=async()=>{
        try{
            let getData=await fetch(`http://localhost:3000/todos/${id}`)
            let jsonData=await getData.json()

            let res=await fetch(`http://localhost:3000/todos/${id}`,{
                method:"PUT",
                headers:{
                    'Content-Type':'application/json'
                },
                body:JSON.stringify({...jsonData,isCompleted:!jsonData.isCompleted})
            })

            if(res.ok){
                console.log("Updated")
            }
        }catch(error){
            console.log(error)
        }
    }

    return(
        <div className="single-container">
            <NavBar/>

            <div className="single-card">
                <h1 className="single-task">{data.task}</h1>

                <button 
                    className="single-btn"
                    onClick={()=>onUpdateBtn(data.id)}
                >
                    {data.isCompleted ? "Completed" : "Mark as Complete"}
                </button>

                <p className="single-date">{data.date}</p>
            </div>
        </div>
    )
}

export default SingleToDo