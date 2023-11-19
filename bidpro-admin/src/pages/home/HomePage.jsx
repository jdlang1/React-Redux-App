import React from "react";
//import {Link} from "react-router-dom";
import Jumbotron from "../../components/Jumbotron";
import { Administration } from "../../components/Administration/Administration";
import {Version} from "../../components/Version/Version";
import {Airline} from "../../components/Airline/Airline";

let name = "Tom Jones";
let current = "1.1.0"

export const HomePage = () => {
    return (
        <div className="container">
            <div>
                <Jumbotron 
                    administration={<Administration name={name} />}
                    version={<Version current={current} />}
                />
            </div>
            
            <div className="row">
                <Airline name={"American Airlines"} path={"/american-airlines/bidtypes"} />
                <Airline name={"Alaska Airlines"} path={"/alaska-airlines/bidtypes"} />
                <Airline name={"Frontier Airlines"} path={"/frontier-airlines/bidtypes"} />
                <Airline name={"UPS"} path={"/ups/bidtypes"} />
            </div>


            
            {/* 
            <h1>My CIS117 BidPro Admin App</h1>
            <ul>
                <li>
                    <Link to="/american-airlines/bidtypes">American Airlines - BidTypes</Link>
                </li>
                <li>
                    <Link to="/american-airlines/pilots">American Airlines - Pilots</Link>
                </li>
                <li>
                    <Link to="/alaska-airlines/bidtypes">Alaska Airlines - BidTypes</Link>
                </li>
                <li>
                    <Link to="/alaska-airlines/pilots">Alaska Airlines - Pilots</Link>
                </li>
                <li>
                    <Link to="/frontier-airlines/bidtypes">Frontier Airlines - BidTypes</Link>
                </li>
                <li>
                    <Link to="/frontier-airlines/pilots">Frontier Airlines - Pilots</Link>
                </li>
                <li>
                    <Link to="/ups/bidtypes">UPS - BidTypes</Link>
                </li>
            </ul>
            
            <h2>Examples</h2>
            <ul>
                <li>
                    <Link to="/examples/forms">Forms</Link>
                </li>
            </ul> 
            */}
        </div>
    );
};