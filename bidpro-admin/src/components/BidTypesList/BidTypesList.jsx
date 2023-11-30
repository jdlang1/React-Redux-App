import React from "react";
import PropTypes from "prop-types";
import { BidType } from "../BidType/BidType";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFilter, faPlus, faRotate } from "@fortawesome/free-solid-svg-icons";

import { useSelector } from "react-redux";
import { selectBidTypes } from "../../redux/bidTypeSlice";


export const BidTypesList = ({airline, bidTypes}) => {
    const allBidTypes = useSelector(selectBidTypes);
    if(allBidTypes && allBidTypes.length > 0 ) {
        bidTypes = allBidTypes.filter(bidType => bidType.airline === airline)
    }

    return (
        <div className="table-responsive">
            <section className="flex-table">
                <div className="flex-row header">
                    <div className="flex-column">ID</div>
                    <div className="flex-column">Bid Types</div>
                    <div className="flex-column">Status</div>
                    <div className="flex-column"># Bid Periods</div>
                    <div className="flex-column">Last Import</div>
                    <div className="flex-column">&nbsp;</div>
                </div>
                {bidTypes.map(bidType => {
                    return <BidType key={bidType.id} bidType={bidType} />
                })}
            </section>
            
        </div>

        // <div>
        //     <table class="table table-striped">
        //         <thead>
        //             <tr >
        //                     <th scope="col">ID</th>
        //                     <th scope="col">Bid Types</th>
        //                     <th className="text-center" scope="col">Status</th>
        //                     <th className="text-center" scope="col"># of Bid Periods</th>
        //                     <th className="text-center" scope="col">Last Import</th>
        //                     <th className="button-column">
        //                         <FontAwesomeIcon icon={faFilter} />
        //                         <FontAwesomeIcon icon={faPlus} /> 
        //                         <FontAwesomeIcon icon={faRotate} />
        //                     </th>
        //             </tr>
        //         </thead>
        //         <tbody>
        //             {bidTypes.map((args, i) => {
        //             return <BidType key={i} {...args} />
        //             })}
        //         </tbody>
        //     </table>
        // </div>
    );
}
BidTypesList.propTypes = {
    bidTypes: PropTypes.arrayOf(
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

// .flex-table {
//     min-width: 800px;
//   }
  
//   .header {
//     background-color: #83a4c4;
//     color: white;
//   }
  
//   .flex-row {
//     display: flex;
//     flex-flow: row wrap;
//     align-items: center;
//   }
  
//   .flex-column {
//     width: calc(100% / 6);
//     text-align: center;
//     padding:  1px;
//   }
  