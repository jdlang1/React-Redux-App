import React from "react";
import {Link} from "react-router-dom";
import ReverseString from "../../../components/ReverseString";
 

export const FAPilots = () => {
    return (
        <div className="container">
            <h1>Frontier Airlines - Pilots</h1>
            <ReverseString />
            <Link to="/">Home</Link>
        </div>
        
    );
};