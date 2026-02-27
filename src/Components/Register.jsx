import React, { useState } from "react"
import { useNavigate } from "react-router-dom"

function Register() {
    const navigate = useNavigate()

    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState(false)

    const onHandleSubmit = async (e) => {
        e.preventDefault()

        // Validation
        if (!username || !email || !password) {
            alert("All fields are required")
            return
        }

        setError(false)

        const userDetails = { username, email, password }

        try {
            // Check if user already exists
            let getData = await fetch(`http://localhost:3000/users?email=${email}`)
            let jsonData = await getData.json()

            if (jsonData.length > 0) {
                setError(true)
                return
            }

            // Register new user
            let res = await fetch("http://localhost:3000/users", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(userDetails)
            })

            if (res.ok) {
                alert("Registration Successful ✅")
                navigate("/login")
            }

        } catch (error) {
            console.log("Error:", error)
        }
    }

    return (
        <div className="auth-container">
            <form onSubmit={onHandleSubmit} className="auth-form">

                <h2 className="auth-title">Register</h2>

                <label className="auth-label">Username:</label>
                <input
                    type="text"
                    className="auth-input"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter username"
                />

                <label className="auth-label">Email:</label>
                <input
                    type="email"
                    className="auth-input"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter email"
                />

                <label className="auth-label">Password:</label>
                <input
                    type="password"
                    className="auth-input"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                />

                {error && <p className="auth-error">User already exists</p>}

                <button type="submit" className="auth-btn">
                    Register
                </button>

                <p className="auth-switch">
                    Already have an account?{" "}
                    <span onClick={() => navigate("/login")} className="auth-link">
                        Login
                    </span>
                </p>

            </form>
        </div>
    )
}

export default Register