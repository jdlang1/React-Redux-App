import React, { useState } from "react";
import { Link } from "react-router-dom";

//import ContactInput from "../../../components/ContactInput";
import ContactValidationInput from "../../../components/ContactValidationInput";
import ContactOutput from "../../../components/ContactOutput";
//import { BidTypesList } from "../../../components/BidTypesList/BidTypesList";

export const Forms = () => {
    /**Hooks */
    const [contactToDisplay, updateContact] = useState(null);

    /**JavaScript */
    const addContact = (contact) => {
        updateContact(contact);
    }

    /**JSX */
    return (
        <div className="container">
            <h1>Forms Example</h1>
            {/* <ContactInput addContact={addContact} /> */}
            <ContactValidationInput addContact={addContact} />
            <ContactOutput contact={contactToDisplay} />
            {/* <BidTypesList tableRows={
                [
                    {
                        id: 1,
                        airline: "AA",
                        fleet: "73G", 
                        seat: "CPT",
                        domicile: "ANC",
                        status: 0,
                        numOfBidPeriods: 1,
                        importedOn: "Nov 1 2017 12:00AM"
                    }, 
                    {
                        id: 2,
                        airline: "AA",
                        fleet: "73G", 
                        seat: "CPT",
                        domicile: "LAC",
                        status: 0,
                        numOfBidPeriods: 1,
                        importedOn: "Nov 1 2017 12:00AM"
                    }, 
                    {
                        id: 3,
                        airline: "AA",
                        fleet: "73G", 
                        seat: "CPT",
                        domicile: "PDX",
                        status: 0,
                        numOfBidPeriods: 1,
                        importedOn: "Nov 1 2017 12:00AM"
                    }, 
                ]
            } /> */}
            <Link to="/">Home</Link>
        </div>
    );
};