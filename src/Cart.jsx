const intl = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
})

export default function Cart({ cart, checkout }) {
    //cart is immutable so we should not modify it directly, we should create a new array and set it to the state
    //one way data flow is important in react because it makes it easier to debug and it makes 
    // it easier to understand how data flows in the application

    // only way to modify the cart is to use the setCart 
    // function that is passed as a prop from the parent component (Order.jsx) and we can use it to add or remove items from the cart


    // a component can only modify its own state and it cannot modify the state of its 
    // parent component or child component or any other component, 
    // this is called unidirectional data flow and it is one of the core principles of React
    let total = 0;
    for (let i = 0; i < cart.length; i++) {
        total += cart[i].pizza.sizes[cart[i].size];
    }

    return (
        <div className="cart">
            <h2>Cart</h2>
            <ul>
                {cart.map((item, index) => (
                    <li key={index}>
                        <span className="size">{item.size}</span> -
                        <span className="type">{item.pizza.name}</span> -
                        <span className="price">{item.price}</span>
                    </li>
                ))}
            </ul>
            <p>Total: {intl.format(total)}</p>
            <button onClick={checkout}>Checkout</button>
        </div>
    )
}