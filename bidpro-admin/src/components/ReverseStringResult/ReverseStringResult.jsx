import React from "react";
import PropTypes from "prop-types";

export const ReverseStringResult = ({
    reverseStringResult: {originalString, reversedString, isPalindrome}, id
}) => {
    //console.log(id)
    return (
        <li className="list-group-item">
            <div className="d-flex justify-content-between">
                <div className="flex-container">
                    <div className="flex-top flex-id">{id}.</div>
                    <div>
                        <div className="bold">Original String: {originalString}</div>
                        <div>Reversed String: {reversedString}</div>
                    </div>
                </div>
                {isPalindrome && 
                (<div>
                    <span className="badge rounded-pill bg-primary flex-top">P</span>
                </div>)}
            </div>
        </li>
    )     
}

ReverseStringResult.propTypes= {
    reverseStringResult: PropTypes.shape( 
        {
            originalString: PropTypes.string.isRequired,
            reversedString: PropTypes.string.isRequired,
            isPalindrome: PropTypes.bool.isRequired
        }
    )
}