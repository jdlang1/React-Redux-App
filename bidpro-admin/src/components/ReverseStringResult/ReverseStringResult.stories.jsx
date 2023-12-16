import { ReverseStringResult } from "./ReverseStringResult";

export default {
    title: "Components/ReverseStringResult",
    component: ReverseStringResult,
}

const Template = (args) => (
    <div className="card" >
        <ul className="list-group list-group-flush"> 
            <ReverseStringResult {...args} />
        </ul>
    </div>
)

export const Default = Template.bind({});
Default.args = {
    reverseStringResult: {
        originalString: "kayak",
        reversedString: "kayak",
        isPalindrome: true
    },
    id: 1,
}