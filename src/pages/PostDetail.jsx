import { useParams, Link } from "react-router-dom";
import posts from "../data";

export default function PostDetail() {
  const { id } = useParams();
  const post = posts.find(p => p.id === parseInt(id));

  if (!post) return <p>Article introuvable.</p>;

  return (
    <article className="post">
      <img src={post.image} alt={post.title} className="post-image" />
      <h1>{post.title}</h1>
      <p className="post-content">{post.content}</p>
      <Link to="/" className="back-link">← Retour à l’accueil</Link>
    </article>
  );
}
