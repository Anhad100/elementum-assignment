import './Testimonials.css';

const scattered = [
  { src: 'https://i.pravatar.cc/200?img=21', className: 'a' },
  { src: 'https://i.pravatar.cc/200?img=22', className: 'b' },
  { src: 'https://i.pravatar.cc/200?img=23', className: 'c' },
  { src: 'https://i.pravatar.cc/200?img=24', className: 'd' },
  { src: 'https://i.pravatar.cc/200?img=25', className: 'e' },
  { src: 'https://i.pravatar.cc/200?img=26', className: 'f' },
  { src: 'https://i.pravatar.cc/200?img=27', className: 'g' },
  { src: 'https://i.pravatar.cc/200?img=28', className: 'h' },
];

export default function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">
      {scattered.map((p, i) => (
        <img
          key={i}
          src={p.src}
          alt="Customer"
          className={`testimonials__avatar testimonials__avatar--${p.className}`}
        />
      ))}

      <div className="container testimonials__content">
        <h2 className="testimonials__heading">
          <span className="highlight-green">What</span> our customer
          <br />
          says <span className="underline-yellow">About Us</span>
        </h2>

        <div className="testimonials__card">
          <span className="testimonials__quote testimonials__quote--open">
            &ldquo;
          </span>
          <p className="testimonials__text">
            Elementum delivered the site within the timeline as they
            requested. In the end, the client found a 50% increase in traffic
            within days since its launch. They also had an impressive ability
            to use technologies that the company hasn&apos;t used, which have
            also proved to be easy to use and reliable.
          </p>
          <span className="testimonials__quote testimonials__quote--close">
            &rdquo;
          </span>
        </div>
      </div>
    </section>
  );
}
