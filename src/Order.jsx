import Pizza from "./pizza";
import { useState, useEffect, useContext } from "react";
import Cart from "./Cart.jsx";
import { CartContext } from "./contexts.jsx";
const intl = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
})


//below named export function is better 
//than arra\w function because it has name and it is easier to debug
//also it is better to use default export for components because it is easier to import and it is more common convention
export default function Order() {
    // const pizzaType = "pepperoni";
    // const pizzaSize = "M";
    //never use hooks in conditional statements or loops because it can cause bugs and it can break the rules of hooks

    const [pizzaTypes, setPizzaTypes] = useState([]);
    const [pizzaType, setPizzaType] = useState("pepperoni");
    const [pizzaSize, setPizzaSize] = useState("M");
    const [cart, setCart] = useContext(CartContext); //     useState([]); //cart is an array of objects {pizza: pizzaObject, size: "S"|"M"|"L", price: number}
    const [loading, setLoading] = useState(true);

    async function checkout() {
        setLoading(true);
        await fetch("/api/order", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ cart })
        });
        setCart([]);
        setLoading(false);
    }

    let price, selectedPizza;

    if (!loading) {
        selectedPizza = pizzaTypes.find((pizza) => pizza.id === pizzaType);
        price = intl.format(
            selectedPizza.sizes ? selectedPizza.sizes[pizzaSize] : ""
        );

    }



    async function fetchPizzaTypes() {
        // await new Promise(resolve => setTimeout(resolve, 10000));

        const pizzaRes = await fetch("/api/pizzas");
        const pizzaJson = await pizzaRes.json();
        setPizzaTypes(pizzaJson);
        setLoading(false);
    }

    useEffect(() => {
        fetchPizzaTypes();
    }, []);//[] means this effect will run only once when the component is mounted


    //     useEffect(() => {
    //     fetchPizzaTypes(pizzaSize);
    // }, [pizzaSize]);//this effect will run every time the pizzaSize state changes


    return (
        <div className="order-page">  <div className="order">
            <h2>Create Your Order</h2>
            <form onSubmit={(e) => {
                e.preventDefault();
                setCart([...cart, { pizza: selectedPizza, size: pizzaSize, price }]);
            }}>
                <div>
                    <div>
                        <label htmlFor="pizza-type">Pizza Type</label>
                        <select
                            onChange={(e) => setPizzaType(e.target.value)}
                            name="pizza-type" value={pizzaType}       >
                            {
                                pizzaTypes.map((pizza) => (
                                    <option key={pizza.id} value={pizza.id}>{pizza.name} </option>
                                ))
                            }
                        </select>
                    </div>

                    <div
                    //one event listner on parent
                    // onChange={(e) => setPizzaSize(e.target.value)}
                    //can work in this case but generally not good
                    // for each we have to do onChange and we have to check the value of each input and set the state accordingly 
                    >
                        <label htmlFor="pizza-size">Pizza Size</label>

                        <span>
                            <input
                                type="radio"
                                name="pizza-size"
                                value="S"
                                checked={pizzaSize === "S"}
                                id="pizza-s"
                                onChange={(e) => setPizzaSize(e.target.value)}
                            />

                            <label htmlFor="pizza-s">Small</label>

                        </span>
                        <span>
                            <input
                                type="radio"
                                name="pizza-size"
                                value="M"
                                checked={pizzaSize === "M"}
                                id="pizza-m"
                                onChange={(e) => setPizzaSize(e.target.value)}
                            />

                            <label htmlFor="pizza-m">Medium</label>
                        </span>
                        <span>
                            <input
                                type="radio"
                                name="pizza-size"
                                value="L"
                                checked={pizzaSize === "L"}
                                id="pizza-l"
                                onChange={(e) => setPizzaSize(e.target.value)}
                            />

                            <label htmlFor="pizza-l">Large</label>
                        </span>

                    </div>
                    <button type="submit">Add to Cart</button>
                </div>
                {
                    loading ? (<p>Loading...</p>) : (
                        <div className="order-pizza">
                            <Pizza
                                name={selectedPizza.name}
                                description={selectedPizza.description}
                                image={selectedPizza.image} />

                            <p>
                                {price}
                            </p>
                        </div>

                    )
                }
            </form>

        </div>
            {
                loading ? (<h2>Loading...</h2>) : (
                    <Cart cart={cart} checkout={checkout} />
                )
            }
        </div>
    )



}