import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import PostDetail from "./pages/PostDetail";
import About from "./pages/About"; // 👈 Ajout ici

export default function App() {
  return (
    <div className="app-container">
      <header className="header">
        <div className="container nav">
          <Link to="/" className="logo">MiniBlog</Link>
          <nav>
            <Link to="/">Accueil</Link>
            <Link to="/about">À propos</Link> {/* 👈 lien mis à jour */}
          </nav>
        </div>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/post/:id" element={<PostDetail />} />
          <Route path="/about" element={<About />} /> {/* 👈 nouvelle route */}
        </Routes>
      </main>

      <footer className="footer">
        © {new Date().getFullYear()} MiniBlog. Tous droits réservés.
      </footer>
    </div>
  );
}
