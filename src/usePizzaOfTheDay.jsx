import { useState, useEffect, useDebugValue } from "react";

//if you use "use" then linting wiil catch error that is from hooks and it will be easier to debug and it is a convention to use "use" in the name of custom hooks
export const usePizzaofTheDay = () => {
    const [pizzaOfTheDay, setPizzaOfTheDay] = useState(null);
    useDebugValue(pizzaOfTheDay ? pizzaOfTheDay.name : "No pizza of the day");

    useEffect(() => {
        async function fetchPizzaOfTheDay() {
            await new Promise(resolve => setTimeout(resolve, 1000));
            const res = await fetch("/api/pizza-of-the-day");
            const pizzaJson = await res.json();
            setPizzaOfTheDay(pizzaJson);
        }
        fetchPizzaOfTheDay();
    }, []);

    return pizzaOfTheDay;
};

