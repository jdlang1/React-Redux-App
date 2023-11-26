import { BidType } from "./BidType";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFilter, faPlus, faRotate, faXmark, faAnglesRight, faCloudArrowDown } from "@fortawesome/free-solid-svg-icons";

export default {
    title: "Components/BidType",
    component: BidType,
}

const Template = (args) => (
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
                <BidType {...args} />
            </tbody>
        </table>
    </div>
)

export const Default = Template.bind({});
Default.args = {
    id: 6,
    airline: "AA",
    fleet: "73G", 
    seat: "FO",
    domicile: "LAX",
    status: 0,
    numOfBidPeriods: 1,
    importedOn: "Nov 1 2017 12:00AM"
}