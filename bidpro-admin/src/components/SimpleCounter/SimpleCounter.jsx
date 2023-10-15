import React, {useState} from "react";

export const SimpleCounter = () => {
    const[count, setCount] = useState(0);

    const addToCount = () => {
        setCount(count + 1);
    }

    const subtractFromCount = () => {
        setCount(count - 1);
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