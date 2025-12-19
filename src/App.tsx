import ProductList from "./components/ProductList"

function App() {
  return (
    <div>
      <h1>Learning Redux Toolkit</h1>

      {/* 
        ProductList: 
        component using Redux Toolkit to fetch products from API 
      */}
      <ProductList />
    </div>
  )
}

export default App
