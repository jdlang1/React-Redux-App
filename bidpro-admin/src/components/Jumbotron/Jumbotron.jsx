import React from "react";
import Administration from "../Administration";
import Version from "../Version";

export const Jumbotron = () => {
    const style = {
        
        
    };

    return (
        <div  style={{ padding: '20px', display: 'flex', background: 'gray' }}>
            <div>
                <Administration />
            </div>
            <div>
                <Version />
            </div>
             
        </div>
    )
}