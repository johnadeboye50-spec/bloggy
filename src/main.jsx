import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import Layout from './Layout'
import Blogger from './Blogger'
import Playground from './Playground'
import 'bootstrap/dist/css/bootstrap.css'
import Invento from './Invento'
import { AppNameProvider } from './context/AppNameContext'
import { ProductProvider } from './context/ProductsContext'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <Layout/> */}
    <Blogger />
    {/* <Playground/> */}
    {/* <AppNameProvider>
      <ProductProvider>
        <Invento />
      </ProductProvider>
    </AppNameProvider> */}
  </StrictMode>,
)
