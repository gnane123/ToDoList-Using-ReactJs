import {useState} from "react"
import { useNavigate,Link } from "react-router-dom"

function Login(){
    const navigate=useNavigate()

    const[email,setEmail]=useState("")
    const[password,setPassword]=useState("")
    const[error,setError]=useState(false)

    const onHandleSubmit=async(event)=>{
        event.preventDefault()

        try{
            let getData = await fetch(`http://localhost:3000/users?email=${email}`)
            let jsonData = await getData.json()

            if(jsonData.length === 0){
                setError(true)
            }else{
                if(password === jsonData[0].password){
                    localStorage.setItem("login_user",jsonData[0].id)
                    navigate("/")
                }else{
                    setError(true)
                }
            }
        }catch(error){
            console.log(error)
        }
    }

    return(
        <div className="auth-container">
            <form onSubmit={onHandleSubmit} className="auth-form">

                <h2 className="auth-title">Login</h2>

                <label className="auth-label">Email:</label>
                <input 
                    type="email" 
                    className="auth-input"
                    onChange={(e)=>setEmail(e.target.value)}
                />

                <label className="auth-label">Password:</label>
                <input 
                    type="password" 
                    className="auth-input"
                    onChange={(e)=>setPassword(e.target.value)}
                />

                {error && <p className="auth-error">Invalid Credentials</p>}

                <button type="submit" className="auth-btn">
                    Login
                </button>

                <h3 className="auth-switch">
                    Don't have an Account? 
                    <Link to="/register" className="auth-link"> Register</Link>
                </h3>

            </form>
        </div>
    )
}

export default Login