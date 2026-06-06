import { createContext } from "react";

export const CartContext = createContext([[], function () { }]);//passing hook here as well as function to update the cart, so that we can use it in any component without prop drilling