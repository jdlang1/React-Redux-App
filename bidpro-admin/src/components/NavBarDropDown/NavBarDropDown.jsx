import React from "react";
import PropTypes from "prop-types"
import { Link } from "react-router-dom";

//import { Logo } from "../Logo/Logo";
//import { NavBarDropDown } from "../NavBarDropDown/NavBarDropDown"

export const NavBarDropDown = ({
    airlineName,
    bidTypesPath,
    pilotsPath
}) => (
    <li className="nav-item dropdown d-inline-block">
        <a 
            className="nav-link dropdown-toggle text-light" 
            href="/"
            id="navbarDropdown"
            role="button"
            data-bs-toggle="dropdown"
            aria-expanded="false"
        >
            {airlineName}
        </a>
        <ul 
            className="dropdown-menu dropdown-menu-end"
            aria-labelledby="navbarDropDown"
        >
            <li>
                <Link className="dropdown-item"  to={bidTypesPath}>
                    BidTypes
                </Link>
            </li>
            <li>
                <hr className="dropdown-divider" />
            </li>
            <li>
                <Link className="dropdown-item" to={pilotsPath}>
                    Pilots
                </Link>
            </li>
        </ul>
    </li>
);

//Add in the Prop Types
NavBarDropDown.propTypes= {
    airlineName: PropTypes.string.isRequired,
    bidTypesPath: PropTypes.string.isRequired,
    pilotsPath: PropTypes.string.isRequired,
}