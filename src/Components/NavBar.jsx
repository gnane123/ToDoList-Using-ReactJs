import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'

function NavBar(){
    const navigate=useNavigate()

    const styles=({isActive})=>{
        return{
            color:isActive?"black":"blue"
        }
    }

    const onLogoutBtn=()=>{
        localStorage.removeItem("login_user")
        navigate("/login")
    }

    return(
        <nav className="navbar">

            <div className="nav-links">
                <NavLink to="/" style={styles} className="nav-link">
                    All ToDos
                </NavLink>

                <NavLink to="/completedToDos" style={styles} className="nav-link">
                    Completed ToDos
                </NavLink>

                <NavLink to="/pendingToDos" style={styles} className="nav-link">
                    Pending ToDos
                </NavLink>
            </div>

            <button 
                className="logout-btn"
                onClick={onLogoutBtn}
            >
                Logout
            </button>

        </nav>
    )
}

export default NavBar