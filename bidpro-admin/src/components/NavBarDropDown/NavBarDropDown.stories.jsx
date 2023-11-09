import { NavBarDropDown } from "./NavBarDropDown";

export default {
    title: "Components/NavBarDropDown",
    component: NavBarDropDown,
}

const Template = (args) => <NavBarDropDown {...args} />;
export const ExampleWithName = Template.bind({});

ExampleWithName.args = {
    name: "American Airlines"
}