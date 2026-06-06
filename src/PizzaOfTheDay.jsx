import { usePizzaofTheDay } from "./usePizzaOfTheDay.jsx";

const intl = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
})

const PizzaOfTheDay = () => {
    const pizzaOfTheDay = usePizzaofTheDay();
    // show centered circular loader while data is loading
    if (!pizzaOfTheDay) {
        return (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '200px' }}>
                <div style={{
                    width: 48,
                    height: 48,
                    border: '6px solid #eee',
                    borderTop: '6px solid red',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite'
                }} />
                <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
            </div>
        )
    }

    return (
        <div className="pizza-of-the-day">
            <h2>Pizza of the Day</h2>
            <div>
                <div className="pizza-of-the-day-info">
                    <h3>{pizzaOfTheDay.name}</h3>
                    <p>{pizzaOfTheDay.description}</p>
                    <p className="pizza-of-the-day-price">
                        From: {intl.format(pizzaOfTheDay.sizes.S)}
                    </p>

                </div>

                <img className="pizza-of-the-day-image"
                    src={pizzaOfTheDay.image}
                    alt={pizzaOfTheDay.name} />

            </div>
        </div>
    )
}


export default PizzaOfTheDay;