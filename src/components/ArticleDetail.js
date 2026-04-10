import { useParams, Link } from 'react-router-dom';

function ArticleDetail({ articles }) {
  const { id } = useParams();
  const article = articles.find((a) => a.id.toString() === id);

  if (!article) return <p>Article non trouvé</p>;

  return (
    <div className="detail">
      <h1>{article.titre}</h1>
      <p>{article.contenu}</p>

      <Link to="/" className="btn">
        Retour
      </Link>
    </div>
  );
}

export default ArticleDetail;