import React from "react";
// import {createRoo} from "react-dom"; may break in react 19
import ReactDOM from "react-dom/client";//named import-here only gets createroot function

const pizza = (props) => {
    return React.createElement(
        "div", {},//[] using to return multiple top level react elemnts
        [
            React.createElement("h1", {}, props.name),
            React.createElement("p", {}, props.description)
        ]
    )
}

const App = () => {
    return React.createElement(
        "div",
        {},
        [React.createElement("h1", {}, "Padre Gino's"),
        React.createElement(pizza, { name: "The Pepperoni Pizza", description: "Mozzarella, Pepperoni, Tomato Sauce" }),
        React.createElement(pizza, { name: "The Margherita Pizza", description: "Mozzarella, Tomato Sauce, Basil" }),
        React.createElement(pizza, { name: "The Veggie Pizza", description: "Mozzarella, Bell Peppers, Onions, Mushrooms" }),
        React.createElement(pizza, { name: "The Hawaiian Pizza", description: "Mozzarella, Ham, Pineapple" }),
        React.createElement(pizza, { name: "The BBQ Chicken Pizza", description: "Mozzarella, BBQ Sauce, Grilled Chicken, Red Onions" })
        ]
    )
}

const container = document.getElementById("root");
const root = ReactDOM.createRoot(container);//prepare a Dom container to render a React component
root.render(React.createElement(App));//instance of App component