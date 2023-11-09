import React from "react";
import {NavBar} from "../NavBar/NavBar";
import { Logo } from "../Logo/Logo";

export const Header = () => {
    return (
        //<nav className="bg-primary">Header Goes Here</nav>
        <nav class="navbar navbar-expand-lg justify-content-between custom-navbar">
            <Logo />
            <NavBar />
            {/* <div className="navbar-nav">
                <ul className="navbar-nav">
                    <NavBarDropDown name={"American Airlines"}/> 
                    <NavBarDropDown name={"Alaska Airlines"}/> 
                    <NavBarDropDown name={"Frontier Airlines"}/> 
                    <NavBarDropDown name={"UPS"}/>
                </ul>
            </div> */}
        </nav>
    )
}