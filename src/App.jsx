import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
// import Pizza from "./Pizza.jsx";
import Order from "./Order.jsx";
import PizzaOfTheDay from "./PizzaOfTheDay.jsx";

const App = () => {
    return (
        <div>
            <h1 className="logo">Padre Gino's - Order Now</h1>
            <Order />
            <PizzaOfTheDay />
        </div>
    )
}

const container = document.getElementById("root");
const root = createRoot(container);//prepare a Dom container to render a React component
root.render(
    <StrictMode>
        <App />
    </StrictMode>
);//instance of App component