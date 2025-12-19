import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

import type { RootState, AppDispatch } from "../store/store";
import { fetchProducts } from "../features/productSlice";

function ProductList() {
const dispatch = useDispatch<AppDispatch>();

const { items, getProductLoading } = useSelector(
    (state: RootState) => state.products
);

useEffect(() => {
    if (getProductLoading === "idle") {
    dispatch(fetchProducts());
    }
}, [dispatch, getProductLoading]);

return (
    <div className="container" style={{ marginTop: "55px" }}>
    <h3>Product List</h3>

    {getProductLoading === "loading" && <p>Loading...</p>}

    <table className="table">
        <thead>
        <tr className="text-center">
            <th>Id</th>
            <th>Name</th>
            <th>Price</th>
            <th>Status</th>
            <th>Quantity</th>
            <th>Description</th>
        </tr>
        </thead>
        <tbody className="text-center">
            {items.length > 0 ? (
                items.map((product) => (
                <tr key={product.id}>
                    <td>{product.id || "N/A"}</td>
                    <td>{product.name || "N/A"}</td>
                    <td>{product.price || "N/A"}</td>
                    <td>{product.quantity || "N/A"}</td>
                    <td>{product.status || "N/A"}</td>
                    <td>{product.description || "N/A"}</td>
                </tr>
                ))
            ) : (
                <tr>
                    <td className="text-center" colSpan={6}>
                        No products...
                    </td>
                </tr>
            )}
        </tbody>
    </table>
    </div>
);
}

export default ProductList;
