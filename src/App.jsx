import me from "./img/me.jpg";

const projects = [
  {
    index: "01",
    title: "SDHHE — Billing & Accounting",
    year: "2026",
    description:
      "A shop-management platform for a coffee business: GST billing, batch/FIFO stock costing, credit ledger, expenses, reports and a real-time team chat. Live as a web app and an Android app.",
    tags: ["TypeScript", "React", "Cloudflare Workers", "PostgreSQL", "Expo"],
    link: "https://github.com/manjulaputraphani/SDHHE",
  },
  {
    index: "02",
    title: "Green Coffee Pricing Calculator",
    year: "2026",
    description:
      "A quoting tool that turns purchase, transport, handling, weight-loss and credit costs into a selling price per grade. One shared pricing engine runs on the web app and the offline-first mobile app.",
    tags: ["TypeScript", "Pricing logic", "React Native"],
    link: null,
  },
  {
    index: "03",
    title: "This portfolio",
    year: "2026",
    description:
      "A small, fast single-page site — React with no UI framework, hand-written responsive CSS, and a Cloudflare Pages deploy.",
    tags: ["React", "CSS", "Cloudflare Pages"],
    link: "https://github.com/manjulaputraphani/PortFolio",
  },
];

const skills = [
  {
    number: "01",
    title: "Backend & APIs",
    items: ["C# / .NET", "TypeScript", "REST design", "PostgreSQL"],
  },
  {
    number: "02",
    title: "Web & interface",
    items: ["React", "Responsive UI", "Design systems", "Accessibility"],
  },
  {
    number: "03",
    title: "Mobile & delivery",
    items: ["React Native / Expo", "Android", "PWA & push", "Cloudflare"],
  },
  {
    number: "04",
    title: "Business systems",
    items: ["GST billing", "Inventory & costing", "Reporting", "Automation"],
  },
];

const roles = ["API Developer", "UI/UX Designer", "Cyber Enthusiast", "Entrepreneur"];

function App() {
  const year = new Date().getFullYear();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="nav">
        <div className="container nav-inner">
          <a className="brand" href="#top" aria-label="Phani Kumar — home">
            <span className="brand-mark" aria-hidden="true">
              PK
            </span>
            <span className="brand-text">
              Phani Kumar
              <small>Developer &amp; entrepreneur</small>
            </span>
          </a>

          <nav className="nav-links" aria-label="Primary">
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>

          <a className="nav-cta" href="https://github.com/manjulaputraphani" target="_blank" rel="noreferrer">
            GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">
                <span className="eyebrow-dot" aria-hidden="true" />
                Bengaluru, India
              </p>

              <h1>
                Phani
                <br />
                Kumar
              </h1>

              <p className="hero-lead">
                I build software that real businesses run on — the database, the API, the interface,
                and the small details that make a working day easier.
              </p>

              <ul className="roles" aria-label="Roles">
                {roles.map((role) => (
                  <li key={role}>{role}</li>
                ))}
              </ul>

              <div className="actions">
                <a className="btn btn-primary" href="#work">
                  See my work
                </a>
                <a className="btn btn-ghost" href="mailto:manjulaputra@gmail.com">
                  Get in touch
                </a>
              </div>

              <p className="hero-note">
                Currently building <strong>SDHHE</strong> — billing, inventory and reporting for a
                coffee business.
              </p>
            </div>

            <div className="hero-photo">
              <div className="photo-frame">
                <img src={me} alt="Portrait of Phani Kumar" />
                <div className="photo-badge">
                  <span>Phani Kumar</span>
                  <small>Bengaluru · India</small>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="tech-strip" aria-label="Tools I work with">
          <div className="container tech-inner">
            {[".NET", "TypeScript", "React", "Cloudflare", "PostgreSQL", "Expo"].map((tool) => (
              <span key={tool}>{tool}</span>
            ))}
          </div>
        </div>

        <section className="section" id="about">
          <div className="container">
            <div className="section-head">
              <div>
                <p className="kicker">About</p>
                <h2>Comfortable across the whole stack.</h2>
              </div>
              <p>
                I like owning a problem end to end: the schema, the API, the screen, and the person
                who has to use it at the end of a long day.
              </p>
            </div>

            <div className="about-grid">
              <div className="about-text">
                <p>
                  I&apos;m Phani Kumar, a developer and entrepreneur based in Bengaluru. Most of my
                  work is at <strong>Sree Durga Harihara Enterprises</strong>, where I build the
                  billing, inventory and reporting tools the team runs on every day — from the
                  database and API to the phone app in the delivery van.
                </p>
                <p>
                  Outside of that I&apos;m drawn to interface design, security, and small tools that
                  remove repetitive work. I care about software that stays understandable after the
                  first version ships: clear data, honest numbers, and screens that don&apos;t need a
                  manual.
                </p>
              </div>

              <dl className="facts">
                <div>
                  <dt>Based in</dt>
                  <dd>Bengaluru, India</dd>
                </div>
                <div>
                  <dt>Focus</dt>
                  <dd>APIs, product UI, business tooling</dd>
                </div>
                <div>
                  <dt>Working with</dt>
                  <dd>TypeScript, .NET, React, Cloudflare</dd>
                </div>
                <div>
                  <dt>Currently</dt>
                  <dd>Building SDHHE</dd>
                </div>
              </dl>
            </div>

            <ul className="skills">
              {skills.map((skill) => (
                <li className="skill" key={skill.number}>
                  <span className="skill-number" aria-hidden="true">
                    {skill.number}
                  </span>
                  <h3>{skill.title}</h3>
                  <ul>
                    {skill.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section" id="work">
          <div className="container">
            <div className="section-head">
              <div>
                <p className="kicker">Selected work</p>
                <h2>Things I&apos;ve built and shipped.</h2>
              </div>
              <p>
                A few projects that show how I think about data, interfaces and the people using
                them.
              </p>
            </div>

            <ol className="work-list">
              {projects.map((project) => (
                <li className="work-item" key={project.index}>
                  <div className="work-meta">
                    <span className="work-index">{project.index}</span>
                    <span className="work-year">{project.year}</span>
                  </div>

                  <div className="work-body">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <ul className="tags" aria-label={`Technologies used in ${project.title}`}>
                      {project.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="work-link">
                    {project.link ? (
                      <a href={project.link} target="_blank" rel="noreferrer">
                        View <span aria-hidden="true">↗</span>
                      </a>
                    ) : (
                      <span className="work-private">Private</span>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section contact" id="contact">
          <div className="container">
            <p className="kicker">Contact</p>
            <h2 className="contact-title">
              Have a problem worth
              <br />
              building for?
            </h2>
            <p className="contact-copy">
              I&apos;m always happy to talk about APIs, product ideas, or a tool that would save your
              team a few hours a week.
            </p>

            <div className="contact-links">
              <a className="contact-email" href="mailto:manjulaputra@gmail.com">
                manjulaputra@gmail.com <span aria-hidden="true">→</span>
              </a>
              <div className="contact-side">
                <a href="https://github.com/manjulaputraphani" target="_blank" rel="noreferrer">
                  github.com/manjulaputraphani <span aria-hidden="true">↗</span>
                </a>
                <span>Bengaluru, India</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>© {year} Phani Kumar</span>
          <span>Built with React · Hosted on Cloudflare Pages</span>
        </div>
      </footer>
    </>
  );
}

export default App;
