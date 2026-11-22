import { createContext, useContext } from "react"

// THE CONTEXT MODEL
// This creates the bare bones of what the context is
export const CartItemsContext = createContext({
    items: [
        {
            id: 1,
            quantity: 1
        }
    ],
    setItems: (id: number, amount: number) => { },
    addItems: (id: number, amount: number) => { },
    decreaseItems: (id: number) => { },
    deleteItems: (id: number) => { },
})

// With context, we use because it is like sharing properties and values between components
// and pages of the React app. We CAN just pass on the props, but that is for small and direct children. 
// What if you want to pass along those values in a bigger, more complicated website system, one shared
// context is what this is for

// It is similar to localStorage, except that when vaues in localStorage change, the React page does not 
// re-render itself. So we can use localStorage to initialize the state, and update after a change in the context
// so that it survives the refreshing. 

// THE READER
// this reads the shared context inside a component, no matter which component
export const useCart = () => {
    if (useContext(CartItemsContext) === null) {
        throw new Error("useCart must be used inside CartItemsProvider");
    }

    return useContext(CartItemsContext)
}

// THE PROVIDER
// This shares the `items`, and all of its functions (e.g. `decreaseItems, deleteItems, setItems, addItems`) with the component beneath it
export const CartItemsProvider = CartItemsContext.Provider

// STATE INSIDE COMPONENT
// The context itself doesn't contain values, it is just an object, a tool that can push React's states and therefore values to
// all of the components that the Provider envelopes, and the components can access the functions after it is defined and the values
// by calling useContext  (or useCart in this example!)