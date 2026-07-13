import './Hero.css';

const avatars = [
  { src: 'https://i.pravatar.cc/300?img=12', size: 'md' },
  { src: 'https://i.pravatar.cc/300?img=13', size: 'lg' },
  { src: 'https://i.pravatar.cc/300?img=14', size: 'sm' },
  { src: 'https://i.pravatar.cc/300?img=15', size: 'md' },
  { src: 'https://i.pravatar.cc/300?img=16', size: 'md' },
  { src: 'https://i.pravatar.cc/300?img=17', size: 'md' },
  { src: 'https://i.pravatar.cc/300?img=18', size: 'md' },
  { src: 'https://i.pravatar.cc/300?img=19', size: 'md' },
];

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__deco hero__deco--purple" aria-hidden="true" />
      <div className="hero__deco hero__deco--squiggle" aria-hidden="true" />

      <div className="container hero__head">
        <h1 className="hero__title">
          The <span className="underline-yellow">thinkers</span> and doers
          were changing the <span className="highlight-green">status</span>{' '}
          Quo with
        </h1>
        <span className="hero__blob hero__blob--pink" aria-hidden="true" />
        <span className="hero__blob hero__blob--green" aria-hidden="true" />

        <p className="hero__subtitle">
          We are a team of strategists, designers, communicators, researchers.
          Together, we believe that progress only happens when you refuse to
          play things safe.
        </p>
      </div>

      <div className="hero__avatars">
        {avatars.map((a, i) => (
          <img
            key={i}
            src={a.src}
            alt="Team member"
            className={`hero__avatar hero__avatar--${a.size} hero__avatar--${i}`}
          />
        ))}
      </div>
    </section>
  );
}
