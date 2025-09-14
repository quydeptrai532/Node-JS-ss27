import { Link, Outlet } from "react-router-dom";

export default function BlogLayout() {
    return (
        <div style={{ display: "flex", height: "100vh" }}>
            {/* Sidebar */}
            <aside style={{ width: "200px", padding: "20px", background: "#f4f4f4" }}>
                <h2>My Blog</h2>
                <nav>
                    <ul>
                        <li>
                            <Link to="/blog/posts">Posts</Link>
                        </li>
                    </ul>
                </nav>
            </aside>

            {/* Nội dung chính */}
            <main style={{ flex: 1, padding: "20px" }}>
                <Outlet />
            </main>
        </div>
    );
}
