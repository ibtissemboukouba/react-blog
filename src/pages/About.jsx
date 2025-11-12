// src/pages/About.jsx
export default function About() {
  return (
    <div className="about">
      <h1>À propos de MiniBlog</h1>
      <p>
        Bienvenue sur <strong>MiniBlog</strong> — un projet simple et moderne
        conçu pour apprendre et expérimenter avec React.
      </p>

      <p>
        Ce blog a été créé pour démontrer comment construire une application
        React complète sans dépendances complexes, tout en gardant un design
        propre et responsive.
      </p>

      <p>
        Il n’utilise pas Tailwind, Bootstrap ni aucun framework CSS externe :
        seulement du <strong>CSS natif</strong> bien organisé pour une meilleure
        maîtrise du style et des performances optimales.
      </p>

      <p>
        Vous pouvez vous en inspirer pour créer vos propres projets :
        portfolio, mini CMS, ou même un site vitrine professionnel.
      </p>

      <div className="about-author">
        <img
          src="https://images.unsplash.com/photo-1502685104226-ee32379fefbe?auto=format&fit=crop&w=600&q=80"
          alt="Auteur"
        />
        <div>
          <h2>À propos de l’auteur</h2>
          <p>
            Je suis un développeur passionné par les technologies web modernes
            et j’adore créer des projets clairs, utiles et élégants.  
            Mon objectif : apprendre en construisant, partager mes connaissances
            et aider d’autres à faire de même.
          </p>
        </div>
      </div>
    </div>
  );
}
