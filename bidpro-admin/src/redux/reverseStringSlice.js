import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    reverseStringResults: [
        { 
            originalString: "Hello World",
            reversedString: "dlroW olleH",
            isPalindrome: false
        },
        {
            originalString: "kayak",
            reversedString: "kayak",
            isPalindrome: true
        },
        {
            originalString: "my gym",
            reversedString: "myg ym",
            isPalindrome: true
        },
       { 
            originalString: "Love React",
            reversedString: "tcaeR evoL",
            isPalindrome: false
        },
        { 
            originalString: "mom",
            reversedString: "mom",
            isPalindrome: true
        } 
    ]
}

export const reverseStringSlice = createSlice({
    name: "reverseStringResults",
    initialState,
    // create add object actions
    reducers: {
        addObject: (state, action) => {
            //This is directly modifying state(BAD)
            //state.reverseStringResults.push(action.payload);
            //This is maintaining immutability(GOOD)
            const newReverseStringResults = [...state.reverseStringResults, action.payload];
            return {
                ...state,
                reverseStringResults: newReverseStringResults,
            }
        },
    },
});

export const selectReverseStringResults = (state) => state.reverseStringResults.reverseStringResults;
//export addObject action
export const { addObject } = reverseStringSlice.actions;

export default reverseStringSlice.reducer;