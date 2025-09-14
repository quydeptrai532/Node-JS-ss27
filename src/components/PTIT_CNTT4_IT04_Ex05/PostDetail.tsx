import { useParams } from "react-router-dom";

const posts = [
    {
        id: 1,
        title: "Bài viết 1",
        content:
            "Đây là nội dung chi tiết của bài viết 1. Nội dung có thể dài 3-4 câu để mô tả đầy đủ thông tin. Nó cung cấp thêm nhiều chi tiết thú vị về chủ đề này.",
    },
    {
        id: 2,
        title: "Bài viết 2",
        content:
            "Nội dung chi tiết bài viết 2. Bài viết này giải thích rõ hơn về khái niệm liên quan và đưa ra một số ví dụ minh họa.",
    },
    {
        id: 3,
        title: "Bài viết 3",
        content:
            "Nội dung chi tiết bài viết 3. Đây là nơi bạn có thể đọc thêm chi tiết bổ sung để hiểu rõ hơn.",
    },
    {
        id: 4,
        title: "Bài viết 4",
        content:
            "Nội dung chi tiết bài viết 4. Phần này cung cấp thêm thông tin cần thiết cho người đọc.",
    },
    {
        id: 5,
        title: "Bài viết 5",
        content:
            "Nội dung chi tiết bài viết 5. Đây là phần trình bày sâu hơn để giúp người đọc hiểu rõ hơn.",
    },
];

export default function PostDetail() {
    const { id } = useParams();
    const post = posts.find((p) => p.id === Number(id));

    if (!post) {
        return <h2>Bài viết không tồn tại.</h2>;
    }

    return (
        <div>
            <h2>{post.title}</h2>
            <p>{post.content}</p>
        </div>
    );
}
