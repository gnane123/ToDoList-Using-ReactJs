import React from "react";
import NavBar from "./NavBar";
function NoPageFound(){
    return(
        <div className="no-page-container">
            <NavBar/>
            <h1 className="no-page-text">No Page Found</h1>
        </div>
    )
}
export default NoPageFound