import React, {useState} from "react";
import PropTypes from "prop-types";


export const ContactInput = ({addContact}) => {
    /** Hooks */

    /** JavaScript */
    const [contactInfo, setContactInfo] = useState({
        name: "",
        email: "",
        phoneNumber: "",
    });

    const handleChange = (e) => {
        setContactInfo({...contactInfo, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        //console.log(contactInfo);
        addContact(contactInfo)
    }

    /** JSX */
    return (
        <div className="form-group">
            <form onSubmit={handleSubmit}>
                <div>
                    <h3>Contact Form</h3>
                </div>
                <div className="mt-1">
                    <input 
                        type="text" 
                        placeholder="Name" 
                        className="form-control" 
                        name="name"
                        value={contactInfo.name}
                        onChange={(e) => handleChange(e)} 
                    />
                </div>
                <div className="mt-1">
                    <input 
                        type="email" 
                        placeholder="Email" 
                        className="form-control"
                        name="email" 
                        value={contactInfo.email}
                        onChange={(e) => handleChange(e)} 
                    />
                </div>
                <div className="mt-1">
                    <input 
                        type="number" 
                        placeholder="Phone Number" 
                        className="form-control"
                        name="phoneNumber" 
                        value={contactInfo.phoneNumber}
                        onChange={(e) => handleChange(e)}  
                    />
                </div>
                <div className="mt-1">
                    <button className="btn btn-primary">Submit Contact</button>
                </div>
            </form>
        </div>
    );
}

ContactInput.propTypes = {
    addContact: PropTypes.func.isRequired
}