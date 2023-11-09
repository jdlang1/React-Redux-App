import React, { useState } from "react";
import PropTypes from "prop-types";

export function NavBarDropDown({name}) {
    const [isOpen, setIsOpen] = useState(false);
    const toggleDropDown = () => {
        setIsOpen(!isOpen);
    }

    return (
    <div>    
        {/* <div className="navbar-dropdown">
            <button onClick={toggleDropDown} className="btn btn-secondary dropdown-toggle" >
                {name}
            </button>
            {isOpen && (
                <div className="dropdown-menu" >
                    <a clasName="dropdown-item" href="#">BidTypes</a>
                    <a className="dropdown-item" href="#">Pilots</a>
                </div>
            )}   
        </div> */}

        <li class="nav-item dropdown">
            <a class="nav-link dropdown-toggle navbar-brand" href="#" id="navbarDropdownMenuLink" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                {name}
            </a>
            <div class="dropdown-menu" aria-labelledby="navbarDropdownMenuLink">
                <a clasName="dropdown-item" href="#">BidTypes</a>
                <a className="dropdown-item" href="#">Pilots</a>
            </div>
        </li>
    </div>
    );
}

NavBarDropDown.propTypes = {
    name: PropTypes.string
}