import React from "react";
import { useFormik } from "formik";
import PropTypes from "prop-types";

const validate = (values) => {
    const errors = {};

    if(!values.name) {
        errors.name = "Name is Required";
    } else if (values.name.length < 3) {
        errors.name = "Name must be at least three characters";
    }

    if(!values.email) {
        errors.email = "Email is Required";
    } else if (!/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(values.email)) {
        errors.email = "You have entered an invalid email"
    }

    if(!values.phoneNumber) {
        errors.phoneNumber = "Phone Number is Required";
    } else if (!/^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/.test(values.phoneNumber)) {
        errors.phoneNumber = "You have entred an invalid phone number"
    }

    return errors;
};
export const ContactValidationInput = ({addContact}) => {
    /** Hooks */


    /** JavaScript */
    const formik = useFormik({
        initialValues: {
            name: "",
            email: "",
            phoneNumber: "",
        },
        validate,
        onSubmit: (values) => {
            const phoneNumberAsString = String(values.phoneNumber);
            // console.log(values);
            // console.log({...values, phoneNumber: phoneNumberAsString});
            //addContact(values);
            addContact({...values, phoneNumber: phoneNumberAsString});
        }
    });

    /** JSX */
    return (
        <div className="form-group">
            <form onSubmit={formik.handleSubmit}>
                <div>
                    <h3>Contact Form Validation</h3>
                </div>
                <div className="mt-1">
                    <input 
                        type="text" 
                        placeholder="Name" 
                        className="form-control" 
                        name="name"
                        value={formik.values.name}
                        onChange={formik.handleChange} 
                        onBlur={formik.handleBlur}
                    />
                    {formik.touched.name && formik.errors.name && (
                        <div className="alert alert-danger mt-1">{formik.errors.name}</div>
                    )}
                    
                </div>
                <div className="mt-1">
                    <input 
                        type="text" 
                        placeholder="Email" 
                        className="form-control"
                        name="email" 
                        value={formik.values.email}
                        onChange={formik.handleChange} 
                    />
                    {formik.touched.email && formik.errors.email && (
                        <div className="alert alert-danger mt-1">{formik.errors.email}</div>
                    )}
                </div>
                <div className="mt-1">
                    <input 
                        type="number" 
                        placeholder="Phone Number" 
                        className="form-control"
                        name="phoneNumber" 
                        value={formik.values.phoneNumber}
                        onChange={formik.handleChange}  
                    />
                    {formik.touched.phoneNumber && formik.errors.phoneNumber && (
                        <div className="alert alert-danger mt-1">{formik.errors.phoneNumber}</div>
                    )}
                </div>
                <div className="mt-1">
                    <button className="btn btn-primary">Submit Contact</button>
                </div>
            </form>
        </div>
    );
}

ContactValidationInput.propTypes = {
    addContact: PropTypes.func.isRequired
}