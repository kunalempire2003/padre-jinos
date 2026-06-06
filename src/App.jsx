import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
// import Pizza from "./Pizza.jsx";
import Order from "./Order.jsx";
import Header from "./Header.jsx";
import PizzaOfTheDay from "./PizzaOfTheDay.jsx";
import { CartContext } from "./contexts.jsx";
import { useState } from "react";

const App = () => {
    const cartHook = useState([]);
    return (
        // if you are putting nested context then nearest context should be picked by its component!!
        <CartContext.Provider value={cartHook}>
            <div>
                <Header />
                <Order />
                <PizzaOfTheDay />
            </div>
        </CartContext.Provider>

    )
}

const container = document.getElementById("root");
const root = createRoot(container);//prepare a Dom container to render a React component
root.render(
    <StrictMode>
        <App />
    </StrictMode>
);//instance of App component