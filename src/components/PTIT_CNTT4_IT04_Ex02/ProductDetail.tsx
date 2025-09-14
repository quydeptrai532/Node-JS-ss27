import { useParams } from "react-router-dom";

type Product = {
    id: number;
    name: string;
    price: string;
    description: string;
    image: string;
};

const products: Product[] = [
    { id: 1, name: "iPhone 15 Pro", price: "30.000.000 VND", description: "Điện thoại cao cấp Apple, hiệu năng mạnh mẽ, camera xịn.", image: "https://via.placeholder.com/200" },
    { id: 2, name: "Samsung Galaxy S23", price: "25.000.000 VND", description: "Flagship Samsung, màn hình siêu nét, pin bền.", image: "https://via.placeholder.com/200" },
    { id: 3, name: "OPPO Reno11 5G", price: "10.600.000 VND", description: "Điện thoại tầm trung OPPO, chụp ảnh đẹp.", image: "https://via.placeholder.com/200" },
    { id: 4, name: "Vivo Y17s", price: "3.300.000 VND", description: "Máy phổ thông, pin trâu, hợp học sinh.", image: "https://via.placeholder.com/200" },
    { id: 5, name: "Nokia 8210 4G", price: "1.500.000 VND", description: "Điện thoại cổ điển, nghe gọi cực bền.", image: "https://via.placeholder.com/200" },
];

export default function ProductDetail() {
    const { id } = useParams<{ id: string }>();
    const product = products.find((p) => p.id === Number(id));

    if (!product) {
        return <h2>Sản phẩm không tồn tại.</h2>;
    }

    return (
        <div>
            <h2>{product.name}</h2>
            <img src={product.image} alt={product.name} />
            <p><strong>Giá:</strong> {product.price}</p>
            <p><strong>Mô tả:</strong> {product.description}</p>
        </div>
    );
}
