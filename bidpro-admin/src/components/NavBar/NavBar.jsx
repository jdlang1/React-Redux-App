import React from "react";
import { Logo } from "../Logo/Logo";
import { NavBarDropDown } from "../NavBarDropDown/NavBarDropDown"

export function NavBar() {
    return (
        // <nav class="navbar navbar-expand-lg justify-content-between custom-navbar">
        //     <Logo />
        //     <div className="navbar-nav">
        //         <ul className="navbar-nav">
        //             <NavBarDropDown name={"American Airlines"}/> 
        //             <NavBarDropDown name={"Alaska Airlines"}/> 
        //             <NavBarDropDown name={"Frontier Airlines"}/> 
        //             <NavBarDropDown name={"UPS"}/>
        //         </ul>
        //     </div>
        // </nav>
<nav class="navbar navbar-expand-lg">
<div className="navbar-nav">
    <ul className="navbar-nav">
        <NavBarDropDown name={"American Airlines"}/> 
        <NavBarDropDown name={"Alaska Airlines"}/> 
        <NavBarDropDown name={"Frontier Airlines"}/> 
        <NavBarDropDown name={"UPS"}/>
    </ul>
</div>
</nav>

        
    );
}