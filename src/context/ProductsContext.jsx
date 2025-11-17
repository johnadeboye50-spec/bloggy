import { Children, createContext, useState } from "react";

const ProductsContext = createContext();

const ProductProvider = ({ children }) => {
    // assume we sent a request to an endpoint and it returns the data bellow
    const dummy = [
        {
            id: 1,
            name: "Hp Laptop",
            qty: 5
        },
        {
            id: 2,
            name: "Dell Laptop",
            qty: 3
        }
    ]
    const [products, setProducts] = useState(dummy);
    return (
        <ProductsContext.Provider value={{ products, setProducts }}>
            {children}
        </ProductsContext.Provider>
    )
}
export { ProductsContext, ProductProvider }