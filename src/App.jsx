import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavbarMenu from "./components/NavbarMenu";
import Home from "./pages/Home";
import NewPost from "./pages/NewPost";
import PostView from "./pages/PostView";
import EditPost from "./pages/EditPost";


export default function App() {
  return (
    <Router>
      <div style={{ backgroundColor: "#121212", minHeight: "100vh", color: "white" }}>
        
        <NavbarMenu />

        <div className="container py-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/new" element={<NewPost />} />
            <Route path="/post/:id" element={<PostView />} />
            <Route path="/edit/:id" element={<EditPost />} />
          </Routes>
        </div>

      </div>
    </Router>
  );
}
