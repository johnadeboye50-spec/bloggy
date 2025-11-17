import Header from "./components/invento/Header"
import Create from "./components/invento/Create"
import Product from "./components/invento/Product"
import Footer from "./components/Footer"
import { useEffect } from "react"
const Invento = () => {
    // all your logic goes here
    // a state to mange all products that
    return (
        <div className="container">
            <Header />
            <Create />
            <Product />
            <Footer />
        </div>
    )
}
export default Invento