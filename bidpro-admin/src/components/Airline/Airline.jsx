import React from "react";
import PropTypes from "prop-types";

export function Airline({name}) {
    return (
        <div className="col-6">
            <h1>{name}</h1>
            <p>View the monthly bid data, import history & download statistics.</p>
            <button type="button" class="btn btn-outline-secondary">View</button>
        </div>
    );
}

Airline.propTypes = {
    name: PropTypes.string,
}