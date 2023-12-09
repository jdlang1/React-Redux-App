import React from "react";
import PropTypes from "prop-types";
import { ReverseStringResult } from "../ReverseStringResult/ReverseStringResult";

import { useSelector } from "react-redux";
import { selectReverseStringResults } from "../../redux/reverseStringSlice";

export const ReverseStringResults = ({reverseStringResults}) => {
    reverseStringResults = useSelector(selectReverseStringResults);
    //console.log(reverseStringResults)
    return (
        <>
            <h1>Reverse String Results</h1>
            <div className="card" >
                <ul className="list-group list-group-flush">

                    {reverseStringResults.map((reverseStringResult, i) => {
                        //console.log(i)
                        return <ReverseStringResult key={i} reverseStringResult={reverseStringResult} id={(i+1)} />
                    })}
                </ul>
            </div>
        </>
    )
}

ReverseStringResults.propTypes= {
    reverseStringResults: PropTypes.arrayOf(
        PropTypes.shape( 
            {
                originalString: PropTypes.string.isRequired,
                reversedString: PropTypes.string.isRequired,
                isPalindrome: PropTypes.bool.isRequired
            }
        )
    )
}