import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./App.css";

function Home() {
  return (
    <div className="page">
      <h2>🏠 Home Page</h2>
      <p>Welcome to the Home page of this SPA.</p>
    </div>
  );
}

function Contact() {
  return (
    <div className="page">
      <h2>📞 Contact Page</h2>
      <p>You can contact us here.</p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <nav className="navbar">
          <div className="logo">🚀 MyApp</div>
          <div className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </nav>

        <div className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;