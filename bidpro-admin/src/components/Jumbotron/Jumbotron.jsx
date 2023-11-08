import React from "react";
import PropTypes from "prop-types";
import styles from "../../App.css";
//import { Administration } from "../Administration/Administration";
//import {Version} from "../Version/Version";

/**
 * View component that displays the hello message and version
 */
export function Jumbotron({administration, version}) {
    return (
        <div className="jumbotron mt-3">
            <section className="row">
                {administration}
                {version}
            </section>
                  
        </div>
    );
}
//How do i pass in prop types for these two objects?
Jumbotron.propTypes = {
    administration: PropTypes.element/*<Administration />*/,
    version: PropTypes.element /*<Version />*/,
}