import React from "react";
import { BidTypesList } from "./BidTypesList";

export default {
    title: "Components/BidTypesList",
    component: BidTypesList,
}

const Template = (args) => (
    <BidTypesList {...args} />
)

export const Default = Template.bind({});
Default.args = {
    bidTypes: [
        {
            id: 1,
            airline: "AA",
            seat: "CAPTAIN",
            fleet: "73G",
            domicile: "SEA",
            status: "CURRENT",
            numOfBidPeriods: 3,
            lastImported: new Date().toDateString(),
        },
        {
            id: 2,
            airline: "AA",
            seat: "CAPTAIN",
            fleet: "73G",
            domicile: "GEG",
            status: "CURRENT",
            numOfBidPeriods: 2,
            lastImported: new Date().toDateString(),
        }
        // {
        //     id: 1,
        //     airline: "AA",
        //     fleet: "73G", 
        //     seat: "CPT",
        //     domicile: "ANC",
        //     status: 0,
        //     numOfBidPeriods: 1,
        //     importedOn: "Nov 1 2017 12:00AM"
        // }, 
        // {
        //     id: 2,
        //     airline: "AA",
        //     fleet: "73G", 
        //     seat: "CPT",
        //     domicile: "LAC",
        //     status: 0,
        //     numOfBidPeriods: 1,
        //     importedOn: "Nov 1 2017 12:00AM"
        // }, 
        // {
        //     id: 3,
        //     airline: "AA",
        //     fleet: "73G", 
        //     seat: "CPT",
        //     domicile: "PDX",
        //     status: 0,
        //     numOfBidPeriods: 1,
        //     importedOn: "Nov 1 2017 12:00AM"
        // }, 
        // {
        //     id: 4,
        //     airline: "AA",
        //     fleet: "73G", 
        //     seat: "CPT",
        //     domicile: "SEA",
        //     status: 0,
        //     numOfBidPeriods: 1,
        //     importedOn: "Nov 1 2017 12:00AM"
        // },
        // {
        //     id: 5,
        //     airline: "AA",
        //     fleet: "73G", 
        //     seat: "FO",
        //     domicile: "ANC",
        //     status: 0,
        //     numOfBidPeriods: 1,
        //     importedOn: "Nov 1 2017 12:00AM"
        // },
        // {
        //     id: 6,
        //     airline: "AA",
        //     fleet: "73G", 
        //     seat: "FO",
        //     domicile: "LAX",
        //     status: 0,
        //     numOfBidPeriods: 1,
        //     importedOn: "Nov 1 2017 12:00AM"
        // }, 
    ],
};

