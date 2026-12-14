import { Mark } from '@/components/Mark';
import Phone from '@/components/Phone';
import Reveal from '@/components/Reveal';
import Scene from '@/components/Scene';

const REPO = 'https://github.com/Toky-Andry/Git_mobile';

const features = [
  {
    title: 'Token dans le trousseau',
    text: 'Le token GitHub reste dans le stockage securise du telephone. Il ne passe jamais par un fichier.',
  },
  {
    title: 'Deux modes de commit',
    text: 'Un commit vide qui garde le graphe intact, ou une ligne datee dans log.md avec un vrai diff.',
  },
  {
    title: 'Verrou biometrique',
    text: "Face ID, empreinte ou code. L'app se reverrouille seule apres 20 secondes d'absence.",
  },
  {
    title: 'Plusieurs depots',
    text: 'Tes 100 depots recents, ou une URL. Chaque depot garde son mode et son dernier resultat.',
  },
];

const steps = [
  {
    n: '01',
    title: 'Colle un token',
    text: "Un token fine-grained avec droit d'ecriture. L'app verifie le compte avant de le garder.",
  },
  {
    n: '02',
    title: 'Ajoute un depot',
    text: 'Choisis dans la liste ou colle une URL. Puis choisis le mode de commit.',
  },
  {
    n: '03',
    title: 'Touche Commit & Push',
    text: "L'app relit la branche, cree le commit et deplace la reference. Si la branche bouge, elle reessaie.",
  },
];

const stack = [
  ['Expo', 'base'],
  ['React Native', 'interface'],
  ['TypeScript', 'code type'],
  ['EAS Build', 'APK'],
  ['GitHub API', 'commits'],
  ['SecureStore', 'token'],
];

export default function Page() {
  return (
    <main>
      <div className="backdrop" aria-hidden="true" />

      <header className="nav">
        <a className="brand" href="#top">
          <Mark size={26} />
          <span>GitMobile</span>
        </a>
        <nav className="nav-links">
          <a href="#features">Fonctionnalites</a>
          <a href="#how">Comment ca marche</a>
          <a href="#stack">Technique</a>
          <a className="nav-cta" href={REPO} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </nav>
      </header>

      <section className="hero" id="top">
        <Scene />
        <div className="hero-inner">
          <h1>
            Un bouton.
            <br />
            <span className="grad">Un point vert.</span>
          </h1>
          <p className="hero-lead">
            GitMobile ajoute un commit a tes depots GitHub depuis ton telephone.
            Un geste, et l&apos;activite du jour est en ligne. Sans ordinateur,
            sans terminal.
          </p>
          <div className="hero-actions">
            <a className="btn primary" href={REPO} target="_blank" rel="noreferrer">
              Voir le code
            </a>
            <a className="btn ghost" href="#how">
              Comment ca marche
            </a>
          </div>
          <dl className="hero-stats">
            <div>
              <dt>{'< 10 Mo'}</dt>
              <dd>APK de production</dd>
            </div>
            <div>
              <dt>2 modes</dt>
              <dd>commit vide ou log.md</dd>
            </div>
            <div>
              <dt>0 cle en clair</dt>
              <dd>token dans le trousseau</dd>
            </div>
          </dl>
        </div>
        <div className="scroll-hint" aria-hidden="true">
          <span />
        </div>
      </section>

      <section className="section" id="features">
        <Reveal>
          <p className="eyebrow">Fonctionnalites</p>
          <h2>Un outil petit, precis, et sûr.</h2>
          <p className="section-lead">
            L&apos;app ne fait qu&apos;une chose. Elle la fait vite, et elle ne
            garde pas tes secrets dans un fichier.
          </p>
        </Reveal>

        <div className="cards">
          {features.map((feature, index) => (
            <Reveal key={feature.title} delay={index * 80}>
              <article className="card">
                <span className="card-n">0{index + 1}</span>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section split" id="how">
        <Reveal className="split-text">
          <p className="eyebrow">Comment ca marche</p>
          <h2>Trois gestes. Pas de terminal.</h2>
          <ol className="steps">
            {steps.map((step) => (
              <li key={step.n}>
                <span className="step-n">{step.n}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal className="split-visual" delay={100}>
          <Phone />
        </Reveal>
      </section>

      <section className="section" id="stack">
        <Reveal>
          <p className="eyebrow">Sous le capot</p>
          <h2>Construit avec Expo et TypeScript.</h2>
        </Reveal>
        <div className="stack">
          {stack.map(([name, role], index) => (
            <Reveal key={name} delay={index * 50}>
              <div className="stack-item">
                <strong>{name}</strong>
                <span>{role}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="cta">
        <Reveal>
          <div className="cta-box">
            <div className="cta-glow" aria-hidden="true" />
            <p className="eyebrow">La suite</p>
            <h2>Ton prochain point vert.</h2>
            <p>
              GitMobile est un projet personnel, encore en developpement. Le
              depot montre les sources et l&apos;avancement, commit par commit.
            </p>
            <div className="hero-actions center">
              <a className="btn primary" href={REPO} target="_blank" rel="noreferrer">
                Suivre le projet
              </a>
              <a
                className="btn ghost"
                href={`${REPO}/commits`}
                target="_blank"
                rel="noreferrer"
              >
                Voir les commits
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      <footer className="footer">
        <div className="brand small">
          <Mark size={20} />
          <span>GitMobile</span>
        </div>
        <p>Projet personnel de Toky-Andry. Interface en francais.</p>
        <a href={REPO} target="_blank" rel="noreferrer">
          github.com/Toky-Andry/Git_mobile
        </a>
      </footer>
    </main>
  );
}
