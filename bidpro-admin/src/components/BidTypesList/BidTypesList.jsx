import React from "react";
import PropTypes from "prop-types";
import { BidType } from "../BidType/BidType";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFilter, faPlus, faRotate } from "@fortawesome/free-solid-svg-icons";


export const BidTypesList = ({tableRows}) => {
    return (
        <div>
            <table class="table table-striped">
                <thead>
                    <tr >
                            <th scope="col">ID</th>
                            <th scope="col">Bid Types</th>
                            <th className="text-center" scope="col">Status</th>
                            <th className="text-center" scope="col"># of Bid Periods</th>
                            <th className="text-center" scope="col">Last Import</th>
                            <th className="button-column">
                                <FontAwesomeIcon icon={faFilter} />
                                <FontAwesomeIcon icon={faPlus} /> 
                                <FontAwesomeIcon icon={faRotate} />
                            </th>
                    </tr>
                </thead>
                <tbody>
                    {tableRows.map((args, i) => {
                    return <BidType key={i} {...args} />
                    })}
                </tbody>
            </table>
        </div>
    );
}
BidTypesList.propTypes = {
    tableRows: PropTypes.arrayOf(
        PropTypes.shape({
            id: PropTypes.number.isRequired,
            airline: PropTypes.string.isRequired,
            fleet: PropTypes.string.isRequired,
            seat: PropTypes.string.isRequired,
            domicile: PropTypes.string.isRequired,
            status: PropTypes.number.isRequired,
            numOfBidPeriods: PropTypes.number.isRequired,
            importedOn: PropTypes.string.isRequired,
        })
    ).isRequired,
}

