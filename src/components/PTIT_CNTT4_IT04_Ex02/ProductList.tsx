import { Link } from "react-router-dom";

type Product = {
    id: number;
    name: string;
    price: string;
    description: string;
    image: string;
};

const products: Product[] = [
    { id: 1, name: "iPhone 15 Pro", price: "30.000.000 VND", description: "Điện thoại cao cấp của Apple", image: "https://via.placeholder.com/150" },
    { id: 2, name: "Samsung Galaxy S23", price: "25.000.000 VND", description: "Flagship của Samsung", image: "https://via.placeholder.com/150" },
    { id: 3, name: "OPPO Reno11 5G", price: "10.600.000 VND", description: "Điện thoại tầm trung OPPO", image: "https://via.placeholder.com/150" },
    { id: 4, name: "Vivo Y17s", price: "3.300.000 VND", description: "Điện thoại phổ thông Vivo", image: "https://via.placeholder.com/150" },
    { id: 5, name: "Nokia 8210 4G", price: "1.500.000 VND", description: "Điện thoại cổ điển Nokia", image: "https://via.placeholder.com/150" },
];

export default function ProductList() {
    return (
        <div>
            <h2>Danh sách sản phẩm</h2>
            <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
                {products.map((p) => (
                    <div key={p.id} style={{ border: "1px solid #ccc", padding: "10px", width: "200px" }}>
                        <img src={p.image} alt={p.name} style={{ width: "100%" }} />
                        <h3>{p.name}</h3>
                        <p>{p.price}</p>
                        <Link to={`/products/${p.id}`}>Xem chi tiết</Link>
                    </div>
                ))}
            </div>
        </div>
    );
}
