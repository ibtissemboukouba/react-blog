import { Link } from "react-router-dom";
import posts from "../data";

export default function Home() {
  return (
    <div className="home">
      {/* ===== HERO SECTION ===== */}
      <section className="hero">
        <h1>Bienvenue sur MiniBlog</h1>
        <p>
          Explorez nos articles sur le développement web, la créativité et la
          productivité. Des conseils simples et des exemples concrets pour
          apprendre en construisant.
        </p>
        <Link to="/about" className="hero-btn">En savoir plus</Link>
      </section>

      {/* ===== DERNIERS ARTICLES ===== */}
      <section>
        <h2 className="section-title">📰 Derniers articles</h2>
        <div className="grid">
          {posts.map(post => (
            <Link key={post.id} to={`/post/${post.id}`} className="card">
              <img src={post.image} alt={post.title} className="card-image" />
              <div className="card-content">
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ===== CATÉGORIES ===== */}
      <section>
        <h2 className="section-title">📚 Catégories populaires</h2>
        <div className="categories">
          <div className="category">💻 Développement</div>
          <div className="category">🎨 Design</div>
          <div className="category">📈 Productivité</div>
          <div className="category">🚀 Inspiration</div>
        </div>
      </section>

      {/* ===== TÉMOIGNAGES ===== */}
      <section>
        <h2 className="section-title">💬 Témoignages</h2>
        <div className="testimonials">
          <div className="testimonial">
            <p>
              “Un blog super clair et agréable à lire. Les articles sont courts,
              pratiques et bien expliqués.”
            </p>
            <span>— Amel B.</span>
          </div>
          <div className="testimonial">
            <p>
              “J’aime le style minimaliste et les conseils sur React. On sent
              que c’est fait avec passion !”
            </p>
            <span>— Youssef T.</span>
          </div>
        </div>
      </section>

      {/* ===== NEWSLETTER ===== */}
      <section className="newsletter">
        <h2>📬 Rejoignez la newsletter</h2>
        <p>
          Recevez les derniers articles et astuces directement dans votre
          boîte mail.
        </p>
        <form onSubmit={(e) => e.preventDefault()}>
          <input type="email" placeholder="Votre email" required />
          <button type="submit">S’abonner</button>
        </form>
      </section>
    </div>
  );
}
