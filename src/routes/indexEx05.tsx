import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import BlogLayout from "../components/PTIT_CNTT4_IT04_Ex05/BlogLayout";
import Posts from "../components/PTIT_CNTT4_IT04_Ex05/Posts";
import PostDetail from "../components/PTIT_CNTT4_IT04_Ex05/PostDetail";


export default function IndexEx05() {
    return (
        <Router>
            <Routes>
                <Route path="/blog" element={<BlogLayout />}>
                    <Route path="posts" element={<Posts />} />
                    <Route path="posts/:id" element={<PostDetail />} />
                </Route>
            </Routes>
        </Router>
    );
}
