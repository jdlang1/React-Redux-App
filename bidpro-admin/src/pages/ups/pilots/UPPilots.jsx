import React from "react";
import {Link} from "react-router-dom";
import { ReverseStringResults } from "../../../components/ReverseStringResults/ReverseStringResults"
 

export const UPPilots = () => {
    return (
        <div className="container">
            <h1>UPS - Pilots</h1>
            <ReverseStringResults />
            <Link to="/">Home</Link>
        </div>
        
    );
};
