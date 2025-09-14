import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";

const products = [
    { id: 1, name: "iPhone 15 Pro" },
    { id: 2, name: "Samsung Galaxy S23" },
    { id: 3, name: "OPPO Reno11 5G" },
    { id: 4, name: "Vivo Y17s" },
    { id: 5, name: "Nokia 8210 4G" },
];

export default function ProductList() {
    const [searchParams, setSearchParams] = useSearchParams();
    const searchValue = searchParams.get("search") || "";

    const [keyword, setKeyword] = useState(searchValue);

    // đồng bộ input khi người dùng refresh
    useEffect(() => {
        setKeyword(searchValue);
    }, [searchValue]);

    const handleSearch = () => {
        if (keyword.trim()) {
            setSearchParams({ search: keyword });
        } else {
            setSearchParams({});
        }
    };

    return (
        <div>
            <h2>Danh sách sản phẩm</h2>
            <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Nhập từ khóa tìm kiếm..."
            />
            <button onClick={handleSearch}>Search</button>

            <ul>
                {products.map((p) => (
                    <li key={p.id}>{p.name}</li>
                ))}
            </ul>
        </div>
    );
}
