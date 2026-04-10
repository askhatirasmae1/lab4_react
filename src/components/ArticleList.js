import { Link } from 'react-router-dom';

function ArticleList({ articles }) {
  return (
    <div className="list">
      {articles.map((article) => (
        <div className="card" key={article.id}>
          <h3>{article.titre}</h3>
          <Link to={`/article/${article.id}`} className="btn">
            Lire plus
          </Link>
        </div>
      ))}
    </div>
  );
}

export default ArticleList;