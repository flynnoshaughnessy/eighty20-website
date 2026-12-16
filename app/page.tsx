import { Header } from "@/components/evx/Header";
import { HeroCanvas } from "@/components/evx/HeroCanvas";
import { Reveal } from "@/components/evx/Reveal";
import { Wordmark } from "@/components/evx/Wordmark";
import { evx } from "@/config/evx";
import { faqs, packages } from "@/content/evx";

function BookingLink() {
  return (
    <a className="cta" href={evx.bookingUrl} target="_blank" rel="noopener">
      Book a free 30-minute call <span aria-hidden="true">&#8599;</span>
    </a>
  );
}

const portraitSizes = "(max-width: 720px) 86vw, (max-width: 900px) min(86vw, 510px), min(38vw, 625px)";
const portraitSet = (ext: string) => [480, 720, 960, 1200].map((w) => `/assets/flynn-${w}.${ext} ${w}w`).join(", ");

function structuredData() {
  if (!evx.productionUrl) return null;
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: evx.name,
    url: evx.productionUrl,
    logo: `${evx.productionUrl}/icon.svg`,
    description: evx.description,
    founder: { "@type": "Person", name: "Flynn O’Shaughnessy" },
  };
}

export default function HomePage() {
  const jsonLd = structuredData();
  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <Header />
      <main id="content">
        <div className="hero">
          <div>
            <h1>
              More bookings.<br />
              <i>Less busywork.</i>
            </h1>
            <p>We automate intake and follow-up for independent practices so more inquiries turn into appointments.</p>
            <BookingLink />
          </div>
          <HeroCanvas />
        </div>

        <section className="split">
          <div>
            <div className="label">The problem</div>
            <h2>
              Where time<br />
              <i>slips away.</i>
            </h2>
          </div>
          <ul className="issues">
            <li>Calls go to voicemail while you&rsquo;re with clients.</li>
            <li>Your team enters the same details twice.</li>
            <li>Follow-ups get buried in the inbox.</li>
            <li>Paperwork takes over after closing.</li>
          </ul>
        </section>

        <section id="process">
          <div className="label">How it works</div>
          <h2>
            From first call to <i>working system.</i>
          </h2>
          <div className="process">
            <article>
              <svg viewBox="0 0 60 60" aria-hidden="true">
                <path fill="#00bfdf" d="M0 0H41V12H12V41H0Z" />
                <path fill="#75e5f7" d="M19 19H41V41H19Z" />
              </svg>
              <h3>Audit</h3>
              <p>We review your workflow and rank the five changes worth making first.</p>
            </article>
            <article>
              <svg viewBox="0 0 60 60" aria-hidden="true">
                <path fill="#00eaf3" d="M48 19H60V60H19V48H48Z" />
                <path fill="#75e5f7" d="M19 19H41V41H19Z" />
              </svg>
              <h3>Blueprint</h3>
              <p>You get a 90-day plan with costs, tools and expected returns.</p>
            </article>
            <article>
              <svg viewBox="0 0 60 60" aria-hidden="true">
                <path fill="#00bfdf" d="M0 0H41V12H12V41H0Z" />
                <path fill="#00eaf3" d="M48 19H60V60H19V48H48Z" />
                <path fill="#75e5f7" d="M19 19H41V41H19Z" />
              </svg>
              <h3>Build</h3>
              <p>We put the changes in place and track the results with your team.</p>
            </article>
          </div>
        </section>

        <section>
          <div className="label">What you can expect</div>
          <h2>
            What we <i>build.</i>
          </h2>
          <div className="examples">
            <div className="example">
              <strong>A missed call</strong>
              <span aria-hidden="true">&rarr;</span>
              <p>A text offers a booking link while your team is busy.</p>
            </div>
            <div className="example">
              <strong>A new inquiry</strong>
              <span aria-hidden="true">&rarr;</span>
              <p>A short intake form routes the request and offers available consultation times.</p>
            </div>
            <div className="example">
              <strong>A completed visit</strong>
              <span aria-hidden="true">&rarr;</span>
              <p>A review request goes out automatically after checkout.</p>
            </div>
          </div>
        </section>

        <section className="split about" id="about">
          <div className="photo">
            <picture>
              <source type="image/avif" srcSet={portraitSet("avif")} sizes={portraitSizes} />
              <source type="image/webp" srcSet={portraitSet("webp")} sizes={portraitSizes} />
              <img
                alt="Flynn O&rsquo;Shaughnessy"
                src="/assets/flynn-960.jpg"
                srcSet={portraitSet("jpg")}
                sizes={portraitSizes}
                width={1200}
                height={1800}
                loading="lazy"
                decoding="async"
              />
            </picture>
          </div>
          <div>
            <div className="label">Our founder</div>
            <h2>
              Flynn<br />
              <i>O&rsquo;Shaughnessy</i>
            </h2>
            <p>Flynn founded EVX Advisory to bring enterprise automation to independent practices.</p>
            <p>
              Flynn has spent over 11 years building technology for customer-facing teams. He led marketing automation and AI
              projects at a global company.
            </p>
          </div>
        </section>

        <section id="pricing">
          <div className="label">Packages &amp; pricing</div>
          <div className="row">
            <h2>
              Choose where <i>to start.</i>
            </h2>
            <p>Start with a free 30-minute call. We quote a fixed fee once the scope is clear.</p>
          </div>
          {packages.map((pkg) => (
            <details key={pkg.name}>
              <summary>
                <h3>{pkg.name}</h3>
                <span className="hint">{pkg.hint}</span>
                <b>
                  {pkg.price}
                  <small>{pkg.terms}</small>
                </b>
              </summary>
              {pkg.details.map((d, i) => (
                <p key={i}>{d}</p>
              ))}
            </details>
          ))}
        </section>

        <section className="promise">
          <div className="label">Your commitment</div>
          <h2>
            Your Audit counts <i>toward your Build.</i>
          </h2>
          <p>
            Keep your written findings either way. There&rsquo;s no obligation to continue. Only Advisor and optional Care have
            a three-month minimum.
          </p>
        </section>

        <section className="split faq" id="faq">
          <div>
            <div className="label">FAQ</div>
            <h2>
              Good to <i>know.</i>
            </h2>
          </div>
          <div>
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="closing">
          <h2>
            Where does your<br />
            practice <i>lose time?</i>
          </h2>
          <BookingLink />
        </section>
      </main>
      <footer>
        <a href="#top">
          <Wordmark />
        </a>
        <a href="#top">Back to top &uarr;</a>
      </footer>
      <Reveal />
      {jsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      )}
    </>
  );
}
