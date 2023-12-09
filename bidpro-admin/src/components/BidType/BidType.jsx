import React from "react";
import PropTypes from "prop-types";

// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faXmark, faAnglesRight, faCloudArrowDown } from "@fortawesome/free-solid-svg-icons";

export const BidType = ({
    bidType: { id, fleet, seat, domicile, status, numOfBidPeriods, lastImported },
}) => (
    <div>
        <div className="flex-row">
            <div className="flex-column">{id}</div>
            <div className="flex-column">{seat} {domicile} {fleet}</div>
            <div className="flex-column">{status}</div>
            <div className="flex-column">{numOfBidPeriods}</div>
            <div className="flex-column">{lastImported}</div>
            <div className="flex-column">
                <button className="btn btn-primary btn small btn-block">
                    Import
                </button>
            </div>
        </div>
    </div>
)
// export const BidType = ({
//     id,
//     airline,
//     seat,
//     domicile,
//     fleet,
//     status,
//     numOfBidPeriods,
//     importedOn
// }) => {
//     if (seat === "FO"){
//         seat = "FIRST OFFICER"
//     } else if ( seat === "CPT") {
//         seat = "CAPTAIN"
//     };

//     if(status === 0) {
//         status = "Current"
//     } else if(status === 1) {
//         status = "Importing"
//     };

//     return (
//         <tr>
//             <td className="col-centered">{id}</td>
//             <td className="col-centered">{seat} {domicile} {fleet}</td>
//             <td className="text-center col-centered">{status}</td>
//             <td className="text-center col-centered">{numOfBidPeriods}</td>
//             <td className="text-center col-centered">{importedOn}</td>
//             <td className="column" >
//                     <button className="btn button-color-1 mb-1 "><FontAwesomeIcon icon={faCloudArrowDown} /> Retry Import</button>
//                     <button className="btn button-color-2 mb-1 ">Bid Periods <FontAwesomeIcon icon={faAnglesRight} /></button>
//                     <button className="btn button-color-2 mb-1 ">Import History <FontAwesomeIcon icon={faAnglesRight} /></button>
//                     <button className="btn btn-danger "><FontAwesomeIcon icon={faXmark} /> Delete</button>
//             </td>
//         </tr>   
//     );
// }

BidType.propTypes= {
    id: PropTypes.number.isRequired,
    airline: PropTypes.string.isRequired,
    fleet: PropTypes.string.isRequired,
    seat: PropTypes.string.isRequired,
    domicile: PropTypes.string.isRequired,
    status: PropTypes.number.isRequired,
    numOfBidPeriods: PropTypes.number.isRequired,
    importedOn: PropTypes.string.isRequired,
}

