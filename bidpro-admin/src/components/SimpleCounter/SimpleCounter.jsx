import React, {useState} from "react";

import { useSelector, useDispatch } from "react-redux";
import { selectCount, increment, decrement } from "../../redux/counterSlice";

export const SimpleCounter = () => {
    /**
     * Hooks
     */

    const initialCount = useSelector(selectCount);
    const dispatch = useDispatch();

    const[count, setCount] = useState(initialCount);

    /**
     * JavaScript code
     */

    const addToCount = () => {
        //Add Number to Counter
        dispatch(increment());
        setCount(count + 1);
    }

    const subtractFromCount = () => {
        //Subtract Number to Counter
        dispatch(decrement());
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