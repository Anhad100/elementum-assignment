import './Features.css';

export default function Features() {
  return (
    <section className="features">
      <div className="container features__inner">
        <div className="feature-row">
          <div className="feature-row__text">
            <h2 className="feature-row__title">
              Tomorrow should be{' '}
              <span className="highlight-green">better than today</span>
            </h2>
            <p className="feature-row__body">
              We are a team of strategists, designers, communicators,
              researchers. Together, we believe that progress only happens
              when you refuse to play things safe.
            </p>
            <a className="feature-row__link" href="#services">
              Read more <span className="feature-row__arrow" />
            </a>
          </div>

          <div className="feature-row__media">
            <img
              src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&q=80"
              alt="Two colleagues shaking hands in a meeting"
              className="feature-row__image"
            />
            <span className="feature-row__deco feature-row__deco--coral" />
          </div>
        </div>

        <div className="feature-row feature-row--reverse">
          <div className="feature-row__media">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80"
              alt="Two colleagues reviewing work together"
              className="feature-row__image"
            />
            <span className="feature-row__deco feature-row__deco--triangle" />
          </div>

          <div className="feature-row__text">
            <h2 className="feature-row__title">
              See how we can{' '}
              <span className="underline-yellow">help you progress</span>
            </h2>
            <p className="feature-row__body">
              We add a layer of fearless insights and action that allows
              change makers to accelerate their progress in areas such as
              brand, design, digital, comms and social research.
            </p>
            <a className="feature-row__link" href="#services">
              Read more <span className="feature-row__arrow" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
