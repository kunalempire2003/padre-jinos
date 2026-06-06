// const pizza = (props) => {
//     return React.createElement(
//         "div", {},//[] using to return multiple top level react elemnts
//         [
//             React.createElement("h1", {}, props.name),
//             React.createElement("p", {}, props.description)
//         ]
//     )
// }

const Pizza = (props) => {
    // counter = Date.now();//to get time difference between two clicks
    return (
        <div className="pizza" onClick={() => console.log(`Pizza clicked: ${props.name}, Count: ${counter}`)}>
            {/* <input /> {valid but in html it is self closing tag, in JSX we can write it like this or*/}
            <h1>{props.name}
            </h1> {/* js expression in JSX */}
            <p>{props.description}</p>
            <img src={props.image} alt={props.name} />
        </div>
    )
};

export default Pizza;


// export const pizza = (props) => {
//     return (
//         <div className="pizza">
//             <h1>{props.name}</h1> // js expression in JSX
//             <p>{props.description}</p>
//         </div>
//     )
// };

//above is called named eport
// impot { pizza } from "./pizza"; //named import
// import pizza from "./pizza"; //default import