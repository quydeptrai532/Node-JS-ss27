import { Link } from "react-router-dom";

const posts = [
    { id: 1, title: "Bài viết 1", excerpt: "Giới thiệu về bài viết 1..." },
    { id: 2, title: "Bài viết 2", excerpt: "Giới thiệu về bài viết 2..." },
    { id: 3, title: "Bài viết 3", excerpt: "Giới thiệu về bài viết 3..." },
    { id: 4, title: "Bài viết 4", excerpt: "Giới thiệu về bài viết 4..." },
    { id: 5, title: "Bài viết 5", excerpt: "Giới thiệu về bài viết 5..." },
];

export default function Posts() {
    return (
        <div>
            <h3>Danh sách bài viết</h3>
            <ul>
                {posts.map((post) => (
                    <li key={post.id}>
                        <Link to={`/blog/posts/${post.id}`}>{post.title}</Link>
                        <p>{post.excerpt}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
}
