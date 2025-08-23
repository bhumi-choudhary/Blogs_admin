import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./component/Sidebar";
import Dashboard from "./component/pages/Dashboard";
import Blog from "./component/pages/Blog";
import Tags from "./component/pages/Tags";
import Category from "./component/pages/Category";
import Settings from "./component/pages/Settings";
import Login from "./component/common/Login";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />

       
        <Route element={<Sidebar />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/tags" element={<Tags />} />
          <Route path="/category" element={<Category />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/profile" element={<h2>Profile Page</h2>} />
          <Route path="/logout" element={<h2>Logout Page</h2>} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
