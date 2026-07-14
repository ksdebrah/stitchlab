import Header from './components/Header'
import QuoteForm from './components/QuoteForm'
import Img from './components/Img'
import {
  hero,
  stats,
  trustedBy,
  services,
  work,
  products,
  aboutImg,
  aboutStats,
  reviews,
  quoteSteps,
} from './data'

export default function App() {
  return (
    <>
      <a id="top" />
      <Header />

      <main>
        {/* ---------------------------------------------------------- Hero */}
        <section className="hero">
          <div className="hero__glow" aria-hidden="true" />
          <div className="wrap hero__grid">
            <div className="hero__copy">
              <span className="eyebrow">Custom machine embroidery</span>
              <h1>
                Your logo, stitched to the <span className="grad-text">millimeter.</span>
              </h1>
              <p className="hero__sub">
                Precision digitizing for apparel, caps, and patches — clean stitch
                files, low minimums, and fast turnaround on polos, aprons, and
                workwear.
              </p>
              <div className="hero__cta">
                <a href="#quote" className="btn btn-grad">
                  Get a quote
                </a>
                <a href="#work" className="btn btn-outline">
                  See recent work
                </a>
              </div>
            </div>

            <div className="hero__media">
              <Img src={hero} alt="Embroidered polo shirt with a custom left-chest logo" />
              <div className="hero__card">
                <span className="big">≤0.1mm</span>
                <span className="small">stitch precision</span>
              </div>
            </div>
          </div>
        </section>

        {/* --------------------------------------------------------- Stats */}
        <section className="stats" aria-label="Key metrics">
          <div className="wrap stats__grid">
            {stats.map((s) => (
              <div className="stat" key={s.label}>
                <div className="stat__num">{s.num}</div>
                <div className="stat__label">{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ------------------------------------------------------- Trusted */}
        <section className="trusted" aria-label="Trusted by">
          <div className="wrap">
            <p className="trusted__label">Stitched for teams &amp; brands like these</p>
            <div className="trusted__row">
              {trustedBy.map((name) => (
                <span className="trusted__logo" key={name}>
                  {name}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------ Services */}
        <section className="section" id="services">
          <div className="wrap">
            <div className="section-head">
              <span className="eyebrow">Services</span>
              <h2>Everything from file to finished stitch.</h2>
              <p>
                In-house digitizing and commercial multi-head machines keep quality
                tight and lead times short.
              </p>
            </div>
            <div className="services__grid">
              {services.map((s) => (
                <article className="service" key={s.n}>
                  <div className="service__num grad-text">{s.n}</div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                  <div className="service__arrow" aria-hidden="true">
                    →
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------- Recent work */}
        <section className="section work" id="work">
          <div className="wrap">
            <div className="section-head">
              <span className="eyebrow">Recent work</span>
              <h2>Logos we&rsquo;ve put on garments.</h2>
              <p>A sample of recent runs across polos, aprons, caps, and patches.</p>
            </div>
            <div className="work__grid">
              {work.map((w) => (
                <figure className="work__item" key={w.title}>
                  <Img src={w.img} alt={`${w.title} — embroidered ${w.tag}`} />
                  <figcaption className="work__cap">
                    <span className="title">{w.title}</span>
                    <span className="tag">{w.tag}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------- Shop */}
        <section className="section" id="shop">
          <div className="wrap">
            <div className="section-head">
              <span className="eyebrow">Shop</span>
              <h2>Popular products.</h2>
              <p>Blank goods we stock and stitch — add your logo at checkout.</p>
            </div>
            <div className="shop__grid">
              {products.map((p) => (
                <article className="product" key={p.name}>
                  <Img src={p.img} alt={p.name} />
                  <div className="product__body">
                    <div className="product__name">{p.name}</div>
                    <p className="product__desc">{p.desc}</p>
                    <div className="product__foot">
                      <span className="product__price">
                        <span>from </span>${p.price}
                      </span>
                      <a href="#quote" className="btn btn-dark">
                        Customize
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* -------------------------------------------------------- About */}
        <section className="section about" id="about">
          <div className="wrap about__grid">
            <div className="about__media">
              <Img src={aboutImg} alt="Embroidery machine stitching a logo onto apparel" />
            </div>
            <div>
              <span className="eyebrow">About</span>
              <h2>From one machine in a garage to a full digitizing studio.</h2>
              <p className="about__body">
                We started with a single needle and a stack of blank polos. Today we
                run multi-head commercial machines and do every bit of digitizing
                in-house — so we control the tolerances instead of outsourcing them.
              </p>
              <p className="about__body">
                Tight tolerances, honest timelines, and every approved logo kept on
                file means your reorders come back identical, run after run.
              </p>
              <div className="about__stats">
                {aboutStats.map((s) => (
                  <div className="about__stat" key={s.lbl}>
                    <div className="num">{s.num}</div>
                    <div className="lbl">{s.lbl}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------ Reviews */}
        <section className="section reviews" id="reviews">
          <div className="wrap">
            <div className="section-head">
              <span className="eyebrow">Reviews</span>
              <h2>Trusted by the people who reorder.</h2>
            </div>
            <div className="reviews__grid">
              {reviews.map((r) => (
                <blockquote className="review" key={r.name}>
                  <div className="review__stars" aria-label="5 out of 5 stars">
                    ★★★★★
                  </div>
                  <p className="review__quote">&ldquo;{r.quote}&rdquo;</p>
                  <footer className="review__by">
                    <div className="review__name">{r.name}</div>
                    <div className="review__role">{r.role}</div>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* -------------------------------------------------------- Quote */}
        <section className="section quote" id="quote">
          <div className="wrap quote__grid">
            <div>
              <span className="eyebrow">Get a quote</span>
              <h2>Send your logo. Get a proof.</h2>
              <ol className="steps">
                {quoteSteps.map((s, i) => (
                  <li className="step" key={s.title}>
                    <span className="step__num" aria-hidden="true">
                      {i + 1}
                    </span>
                    <div>
                      <h4>{s.title}</h4>
                      <p>{s.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <QuoteForm />
          </div>
        </section>
      </main>

      {/* -------------------------------------------------------- Footer */}
      <footer className="footer">
        <div className="wrap">
          <div className="footer__top">
            <div>
              <a href="#top" className="wordmark wordmark--light">
                STITCHLAB<span className="dot" aria-hidden="true" />
              </a>
              <p className="footer__tag">
                Custom machine embroidery for polos, aprons, and workwear — digitized
                in-house, stitched to the millimeter.
              </p>
            </div>

            <div className="footer__col">
              <h4>Explore</h4>
              <ul>
                <li>
                  <a href="#work">Work</a>
                </li>
                <li>
                  <a href="#services">Services</a>
                </li>
                <li>
                  <a href="#shop">Shop</a>
                </li>
                <li>
                  <a href="#about">About</a>
                </li>
                <li>
                  <a href="#reviews">Reviews</a>
                </li>
              </ul>
            </div>

            <div className="footer__col">
              <h4>Contact</h4>
              <ul>
                <li>
                  <a href="mailto:hello@stitchlab.co">hello@stitchlab.co</a>
                </li>
                <li>
                  <a href="https://instagram.com" target="_blank" rel="noreferrer">
                    @stitchlab
                  </a>
                </li>
                <li>
                  <a href="tel:+18005550100">(800) 555-0100</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer__bottom">
            <span>© {2026} STITCHLAB. All rights reserved.</span>
            <span>Digitizing · Apparel · Caps · Patches</span>
          </div>
        </div>
      </footer>
    </>
  )
}
