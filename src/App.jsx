import { Route, Routes } from "react-router";
import { useState, useEffect } from "react";

import Home from "./pages/Home";
import About from "./pages/About";
import CreatePost from "./pages/CreatePost";
import PostDetails from "./pages/PostDetails";
import NotFound from "./pages/NotFound";
import MainLayout from "./layouts/MainLayout";

const App = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const getData = async () => {
      try {
        const response = await fetch("https://dummyjson.com/posts");

        if (!response.ok) {
          throw new Error("Unable to fetch data");
        }

        const result = await response.json();
        setPosts(result.posts);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    getData();
  }, []);

  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route
          path="/"
          element={<Home posts={posts} loading={loading} error={error} />}
        />

        <Route
          path="/posts"
          element={<Home posts={posts} loading={loading} error={error} />}
        />

        <Route path="/about" element={<About />} />

        <Route path="/new" element={<CreatePost setPosts={setPosts} />} />

        <Route path="/posts/:id" element={<PostDetails />} />

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
};

export default App;
