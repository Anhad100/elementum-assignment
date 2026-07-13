import './Services.css';

const services = [
  {
    tag: 'Office of multiple interest content',
    title: 'Collaborative & partnership',
  },
  {
    tag: 'The hanger US Air force digital experimental',
    title: 'We talk about our weight',
  },
  {
    tag: 'Delta faucet content, social, digital',
    title: 'Piloting digital confidence',
  },
];

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="container">
        <h2 className="services__heading">
          What we <span className="highlight-green">can</span>
          <br />
          <span className="underline-yellow">offer</span> you!
        </h2>

        <div className="services__list">
          {services.map((s, i) => (
            <div className="services__row" key={i}>
              <span className="services__tag">{s.tag}</span>
              <span className="services__title">{s.title}</span>
              <span className="services__arrow" aria-hidden="true">
                →
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
