import React, {useState} from "react";


export const ReverseString = () => {
    /*
    Hooks
    */
    const [reverseInput, setReverseInput] = useState("");
    const [reverseOutput, setReverseOutput] = useState("");
    
    /*
    JavaScript Code
    */
    const reverseString = () => {
        let inputString = reverseInput;
        let revString = "";

        for(let i = inputString.length - 1; i>=0; i--){
            revString += inputString[i];
        }

        setReverseOutput(revString);
    }

    const clear = () => {
        setReverseInput("");
        setReverseOutput("");
    }
    /*
    JSX Code
    */
    return (
        <>
            <div className="input-group input-group-sm mb-3">
                <span className="input-group-text" id="inputGroup-sizing-default">Orignal String</span>
                <input type="text" 
                    className="form-control" 
                    id="reverseInput"
                    value={reverseInput}
                    onChange={e => setReverseInput(e.target.value)}
                />
            </div>
            <div className="input-group input-group-sm mb-3">
                <span className="input-group-text" id="inputGroup-sizing-default">Reversed String</span>
                <input type="text" readOnly
                    className="form-control"
                    id="reverseOutput"
                    value={reverseOutput}
                    onChange={e => setReverseOutput(e.target.value)}
                />
            </div>
            <div>
                <button className="btn btn-primary" onClick={reverseString}>Display</button>
                {" "}
                <button className="btn btn-danger" onClick={clear}>Clear</button>
            </div>
        </>
    );
};