import { BidType } from "./BidType";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFilter, faPlus, faRotate, faXmark, faAnglesRight, faCloudArrowDown } from "@fortawesome/free-solid-svg-icons";

export default {
    title: "Components/BidType",
    component: BidType,
}

const Template = (args) => (
    <BidType {...args} />
    // <div>
    //     <table class="table table-striped">
    //         <thead>
    //             <tr >
    //                 <th scope="col">ID</th>
    //                 <th scope="col">Bid Types</th>
    //                 <th className="text-center" scope="col">Status</th>
    //                 <th className="text-center" scope="col"># of Bid Periods</th>
    //                 <th className="text-center" scope="col">Last Import</th>
    //                 <th className="button-column">
    //                     <FontAwesomeIcon icon={faFilter} />
    //                     <FontAwesomeIcon icon={faPlus} /> 
    //                     <FontAwesomeIcon icon={faRotate} />
    //                 </th>
    //             </tr>
    //         </thead>
    //         <tbody>
    //             <BidType {...args} />
    //         </tbody>
    //     </table>
    // </div>
)

export const Default = Template.bind({});
Default.args = {
    bidType: {
        id: 1,
        // airline: "AA",
        seat: "CAPTAIN",
        fleet: "73G",
        domicile: "SEA",
        status: "CURRENT",
        numOfBidPeriods: 3,
        lastImported: new Date().toDateString(),
    }
}