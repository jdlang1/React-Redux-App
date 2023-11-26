import React from "react";
import {NavBarDropDown} from "../NavBarDropDown/NavBarDropDown"
//import { Link } from "react-router-dom";
import PropTypes from "prop-types";

export const NavBar = ({dropDowns}) => {
    return (
    <div 
        className="collapse navbar-collapse justify-content-end" 
        id="navbarSupportedContent"
    >
        <ul className="navbar-nav">
            {dropDowns.map((args, i) => {
                //console.log(args);
                return <NavBarDropDown key={i} {...args} />
            })}
        </ul>
    </div>
    // <div>    
    //     <li class="nav-item dropdown">
    //         <a class="nav-link dropdown-toggle navbar-brand" href="#" id="navbarDropdownMenuLink" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
    //             {name}
    //         </a>
    //         <div class="dropdown-menu" aria-labelledby="navbarDropdownMenuLink">
    //             <a clasName="dropdown-item" href="#">BidTypes</a>
    //             <a className="dropdown-item" href="#">Pilots</a>
    //         </div>
    //     </li>
    // </div>
    );
}
//Define the prop types for this component
NavBar.propTypes = {
    dropDowns: PropTypes.arrayOf(
        PropTypes.shape({
            airlineName: PropTypes.string.isRequired,
            bidTypesPath: PropTypes.string.isRequired,
            pilotsPath: PropTypes.string.isRequired,
        })
    ).isRequired,
}
