import React, {useState} from "react";

export const SimpleCounter = () => {
    const[count, setCount] = useState(0);

    const addToCount = () => {
        let ctr = count;
        ctr ++;
        setCount(ctr);
    }

    const subtractFromCount = () => {
        let ctr = count;
        ctr --;
        setCount(ctr);
    }


    return (
        <div className="row">
            <div className="col display-6">Counter: {count}</div>
                <div className="col-1">
                <button className="btn btn-primary" onClick={addToCount}>+</button>
            </div>
            <div className="col-1">
                <button className="btn btn-primary"onClick={subtractFromCount}>-</button>
            </div>
        </div>
    );
}; 