import { createRoot } from "react-dom/client";
import Pizza from "./Pizza.jsx";

const App = () => {
    return (
        <div>
            <h1>Padre Gino's - Order Now</h1>
            <Pizza
                name="Pepperoni"
                description="Spicy pepperoni slices on a bed of 
                tomato sauce and melted cheese."
                image={"/public/pizzas/pepperoni.webp"}
            />
            <Pizza
                name="Hawaiian"
                description="Ham and pineapple on a cheesy base."
                image={"/public/pizzas/hawaiian.webp"}
            />
            <Pizza
                name="Americano"
                description="Classic cheese and tomato sauce wit
                h a crispy crust."
                image={"/public/pizzas/big_meat.webp"}
            />
        </div>
    )
}

const container = document.getElementById("root");
const root = createRoot(container);//prepare a Dom container to render a React component
root.render(<App />);//instance of App component