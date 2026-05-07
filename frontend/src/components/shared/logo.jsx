import React from "react"
import { Link } from "react-router-dom"

const Logo = () => {    
    return (
        <Link to="/">
            <img src="./src/assets/expense logo.png" alt="Logo" 
            className="w-16"/>
        </Link>
    )
}

export default Logo