import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { useState } from 'react';
import Accueil from './pages/Accueil';
import Article from './pages/Article';
import './App.css';

function App() {
  const [articles] = useState([
    {
      id: 1,
      titre: 'React Basics',
      contenu: 'React est une bibliothèque JavaScript pour créer des interfaces.'
    },
    {
      id: 2,
      titre: 'React Router',
      contenu: 'React Router permet de gérer la navigation dans une app React.'
    },
    {
      id: 3,
      titre: 'useState Hook',
      contenu: 'useState permet de gérer le state dans les composants.'
    }
  ]);

  return (
    <BrowserRouter>
      <nav className="navbar">
        <h1>Mon Blog</h1>
        <Link to="/">Accueil</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Accueil articles={articles} />} />
        <Route path="/article/:id" element={<Article articles={articles} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;