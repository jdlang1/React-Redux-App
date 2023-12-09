import React, {useState} from "react";
import { useFormik } from "formik";

import { useDispatch } from "react-redux";
import { addObject } from "../../redux/reverseStringSlice";

const validate = (values) => {
    const errors = {};

    if(values.inputString === "") {
        errors.inputString = "An original string is required.";
    } 

    return errors;
};


export const ReverseStringValidation = () => {
    /*
    Hooks
    */
    // const [reverseInput, setReverseInput] = useState("");
    const [reverseOutput, setReverseOutput] = useState("");

    const [clearButtonDisabled, setClearButtonDisabled] = useState(true);
    //const [isChecked, setIsChecked] =useState(false);
    const [submitted, setSubmitted] = useState(false);

    const dispatch = useDispatch();

    /*
    JavaScript Code
    */
   const formik = useFormik({
        initialValues: {
            inputString: "",
            checkbox: false,
        },
        validate,
        onSubmit: (values) => {
            values.inputString = values.inputString.trim()
            if(values.inputString === ""){
                setClearButtonDisabled(true)
            } else {
                displayReverseString();
                setClearButtonDisabled(false);
                setSubmitted(true);
                handleAddObject();
            }
            
            //console.log(values.inputString);
            //console.log("formik.touched.inputString = " + formik.touched.inputString)
            // console.log(values.inputString.toLowerCase().split(" ").join(""))
            // console.log(values.reverseOutput.toLowerCase().split(" ").join(""))
            formik.touched.inputString = false;
        }
    });

    const displayReverseString = () => {
        let inputString = formik.values.inputString;
        let revString = "";

        for(let i = inputString.length - 1; i>=0; i--){
            revString += inputString[i];
        }
        
        setReverseOutput(revString);
    }

    const isPalindrome = () => {
        if (formik.values.inputString.toLowerCase().split(" ").join("") === reverseOutput.toLowerCase().split(" ").join(""))
        return true
    }

    const clearAll = () => {
        // setReverseInput("");
        formik.values.inputString = "";
        formik.values.checkbox = false;
        
        setReverseOutput("");
        setSubmitted(false);
        setClearButtonDisabled(true);
    }

    const handleInputChange = (e) => {
        formik.handleChange(e);
        setSubmitted(false);
    }
    
    const handleCheckboxChange = (e) => {
        //setSubmitted(true)
        formik.handleChange(e);
        //setSubmitted(false);
    }

    const handleAddObject = () => {
        let inputString = formik.values.inputString;
        let revString = "";
        let palindrome = false;

        for(let i = inputString.length - 1; i>=0; i--){
            revString += inputString[i];
        }
        
        if (inputString.toLowerCase().split(" ").join("") === revString.toLowerCase().split(" ").join("")){
            palindrome = true;
        }

        const objectToAdd = {
            originalString: inputString,
            reversedString: revString,
            isPalindrome: palindrome,
        };
        //console.log(objectToAdd);
        dispatch(addObject(objectToAdd));
    }

    /*
    JSX Code
    */
    return (
        <>
        <div className="form-group">
            <form onSubmit={formik.handleSubmit}>
                <h1>Reverse String</h1>
                <div className="input-group input-group-sm">
                    <span className="input-group-text" id="inputGroup-sizing-default">Orignal String</span>
                    <input type="text" 
                        className={`form-control ${formik.touched.inputString && formik.errors.inputString ? 'is-invalid' : ""} `}
                        id="reverseInput"
                        name="inputString"
                        value={formik.values.inputString}
                        onChange={handleInputChange}
                        //onBlur={formik.handleBlur}
                    />
                </div>

                {formik.touched.inputString && formik.errors.inputString &&
                    (<small className="text-danger">{formik.errors.inputString}</small> )}

                <div className="input-group input-group-sm mt-1">
                    <span className="input-group-text" id="inputGroup-sizing-default">Reversed String</span>
                    <input type="text" readOnly
                        className="form-control"
                        id="reverseOutput"
                        name="reverseString"
                        value={/*formik.values.*/reverseOutput}
                        //onChange={e => setReverseOutput(e.target.value)}
                    />
                    
                </div>
                <div className="form-check">
                    <input 
                        className="form-check-input"
                        type="checkbox"
                        name="checkbox"
                        id="flexCheckDefault"
                        onChange={handleCheckboxChange}
                        //onBlur={formik.handleBlur}
                        checked={formik.values.checkbox}
                    />
                    <label className="form-check-label" /*for="flexCheckDefault"*/>
                        Is the Original String a palindrome?
                    </label>
                </div>

                {formik.values.checkbox && isPalindrome() && submitted &&
                (<div className="alert alert-primary">Yes, the Orignal String of <strong>{formik.values.inputString}</strong> is a palindrome.</div> )}

                {formik.values.checkbox && !isPalindrome() && submitted &&
                (<div className="alert alert-danger">No, the Orignal String of <strong>{formik.values.inputString}</strong> is not a palindrome.</div> )}

                <div>
                    <button className="btn btn-primary" type="submit" /*onClick={reverseString}*/>Display</button>
                    {" "}
                    <button className="btn btn-danger" disabled={clearButtonDisabled} onClick={clearAll}>Clear</button>
                </div>
            </form>
        </div>
        </>
    );
};