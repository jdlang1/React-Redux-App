import React, {useState} from "react";

export const SimpleAddition = () => {
    const[num1, setNum1] = useState("");
    const[num2, setNum2] = useState("");
    const[num3, setNum3] = useState("?");

    const addNums = () => {
        var sum = parseInt(num1) +parseInt(num2)
        setNum3(sum);
    }

    const clear = () => {
        setNum1("");
        setNum2("");
        setNum3("?");
    }


    return (
        <div className="row">
            <div className="col-2">
                <input type="text" 
                    className="form-control" 
                    // id="helloNameInput"
                    // placeholder="Enter a name"
                    value={num1}
                    onChange={e => setNum1(e.target.value)}
                />
            </div>
            <div className="col-1 display-6">+</div>
            <div className="col-2 display-6">
                <input type="text" 
                    className="form-control" 
                    value={num2}
                    onChange={e => setNum2(e.target.value)}
                />
            </div>
            <div className="col-1 display-6">=</div>
            <div className="col-1 display-6">{num3}</div>
            <div className="col-2 d-grid">
                <button className="btn btn-primary" onClick={addNums}>Calculate</button>
            </div>
            <div className="col-2 d-grid">
                <button className="btn btn-danger" onClick={clear}>Clear</button>
            </div>
        </div>
        // <div className="row">
        //     <div className="col display-6">Counter: {count}</div>
        //         <div className="col-1">
        //         <button className="btn btn-primary" onClick={addToCount}>+</button>
        //     </div>
        //     <div className="col-1">
        //         <button className="btn btn-primary"onClick={subtractFromCount}>-</button>
        //     </div>
        // </div>
    );
}; 