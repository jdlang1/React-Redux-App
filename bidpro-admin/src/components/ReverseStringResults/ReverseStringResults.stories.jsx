import React from "react";
import { ReverseStringResults } from "./ReverseStringResults";

import { Provider } from "react-redux";

export default {
    title: "Components/ReverseStringResults",
    component: ReverseStringResults,
}

//Mock up our Redux store
const store = {
    getState: () => {
        return {
            reverseStringResults: [],
        }
    },
    subscribe: () => 0,
}

const Template = (args) => (
    <Provider store={store}>
        <ReverseStringResults {...args}  />
    </Provider>
    
)

export const Default = Template.bind({});
Default.args = {
    reverseStringResults: [
        {
            originalString: "kayak",
            reversedString: "kayak",
            isPalindrome: true
        },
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
    ],
}