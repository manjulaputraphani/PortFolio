import me from "./img/me.jpg";

const experience = [
  {
    initials: "CW",
    title: "Senior Software Engineer",
    company: "CoffeeWeb.com",
    location: "Bengaluru, India · On-site",
    dates: "Dec 2024 — Present",
    points: [
      "Led the migration of a monolith to independently deployable microservices behind an Ocelot API Gateway, applying Clean Architecture and CQRS — cutting p95 response time by 30% by moving report generation off the request path.",
      "Built the live ICE exchange market-data pipeline: Event Hubs ingestion, normalisation on a dedicated VM worker, and real-time prices streamed to customers via Firebase Realtime Database and Firestore with FCM alerts — sustaining 99.9% availability.",
      "Designed hot/cold storage for Coffee Reports — live data in AWS RDS with daily auto-purge, history archived to S3 over TLS — keeping query times flat as history grows while cutting storage cost.",
      "Cut monthly report load times by 40% with Redis caching and improved SQL Server/PostgreSQL performance by 25% through index redesign and Dapper on hot paths.",
      "Hardened the platform with JWT authentication, RBAC for User/Admin roles, Azure Key Vault for secrets and scoped CORS policies, removing hardcoded credentials from the codebase.",
      "Led architecture and code-review standards for a team of 10 engineers (4 junior, 6 mid-level), and rebuilt Azure DevOps CI/CD into multi-stage pipelines with automated test gates — doubling release frequency.",
      "Built a MongoDB-backed live leaderboard for the platform's trading-game module.",
    ],
    tags: ["ASP.NET Core", "Azure", "Event Hubs", "Redis", "SQL Server", "PostgreSQL", "AWS", "Firebase", "MongoDB"],
  },
  {
    initials: "RS",
    title: "Software Engineer",
    company: "Relyon Softech Ltd.",
    location: "Bengaluru, India · On-site",
    dates: "Oct 2021 — Oct 2024",
    points: [
      "Developed RESTful APIs for GST, TDS and payroll systems handling large-scale financial and compliance workflows.",
      "Improved application performance by optimising queries and data structures, reducing resource utilisation.",
      "Designed efficient database schemas and enhanced query performance using EF Core and Dapper.",
      "Built scalable backend services with high data accuracy and reliability for financial processing, and worked cross-functionally to integrate cloud-based solutions into existing systems.",
    ],
    tags: ["C# / .NET", "REST APIs", "EF Core", "Dapper", "SQL Server"],
  },
];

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
    items: ["C# / ASP.NET Core", "REST API design", "Dapper", "EF Core"],
  },
  {
    number: "02",
    title: "Data & performance",
    items: ["SQL Server", "PostgreSQL", "Redis", "MongoDB"],
  },
  {
    number: "03",
    title: "Cloud & real-time",
    items: ["Azure Functions", "Event Hubs", "AWS (RDS, S3)", "Firebase"],
  },
  {
    number: "04",
    title: "Architecture & delivery",
    items: ["Microservices & CQRS", "Azure DevOps CI/CD", "JWT / RBAC", "Code review & mentoring"],
  },
];

const roles = ["Senior Software Engineer", "Real-time Systems", "UI/UX", "Entrepreneur"];

const tools = ["C# / .NET", "Azure", "SQL Server", "PostgreSQL", "Redis", "AWS", "Firebase"];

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
              <small>Senior Software Engineer</small>
            </span>
          </a>

          <nav className="nav-links" aria-label="Primary">
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#work">Work</a>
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
                Senior software engineer building real-time, event-driven systems — and the
                occasional product of my own.
              </p>

              <ul className="roles" aria-label="Roles">
                {roles.map((role) => (
                  <li key={role}>{role}</li>
                ))}
              </ul>

              <div className="actions">
                <a className="btn btn-primary" href="#experience">
                  See my experience
                </a>
                <a className="btn btn-ghost" href="mailto:manjulaputra@gmail.com">
                  Get in touch
                </a>
              </div>

              <p className="hero-note">
                Senior Software Engineer at <strong>CoffeeWeb.com</strong> · building{" "}
                <strong>SDHHE</strong> on the side.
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
            {tools.map((tool) => (
              <span key={tool}>{tool}</span>
            ))}
          </div>
        </div>

        <section className="section" id="about">
          <div className="container">
            <div className="section-head">
              <div>
                <p className="kicker">About</p>
                <h2>Backend depth, product mindset.</h2>
              </div>
              <p>
                Five years of backend engineering across financial compliance and real-time market
                data — with the product sense to care how it feels to use.
              </p>
            </div>

            <div className="about-grid">
              <div className="about-text">
                <p>
                  I&apos;m Phani Kumar, a senior software engineer in Bengaluru with 5+ years
                  building systems that have to be correct and fast. At{" "}
                  <strong>CoffeeWeb.com</strong> I work on real-time market data and reporting for a
                  global coffee trading platform — event-driven services, Redis, SQL Server and
                  PostgreSQL, and the pipelines that keep live prices flowing.
                </p>
                <p>
                  Before that I built GST, TDS and payroll APIs at <strong>Relyon Softech</strong>.
                  On the side I run <strong>SDHHE</strong>, where I design and ship the billing,
                  inventory and reporting tools a coffee business runs on every day — from the
                  database and API to the phone app in the delivery van.
                </p>
              </div>

              <dl className="facts">
                <div>
                  <dt>Based in</dt>
                  <dd>Bengaluru, India</dd>
                </div>
                <div>
                  <dt>Experience</dt>
                  <dd>5+ years</dd>
                </div>
                <div>
                  <dt>Focus</dt>
                  <dd>Backend, real-time systems, product</dd>
                </div>
                <div>
                  <dt>Currently</dt>
                  <dd>Senior Software Engineer, CoffeeWeb.com</dd>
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

        <section className="section" id="experience">
          <div className="container">
            <div className="section-head">
              <div>
                <p className="kicker">Experience</p>
                <h2>Where I&apos;ve worked.</h2>
              </div>
              <p>
                Five years across financial compliance and real-time market data, mostly in .NET and
                the Azure/AWS ecosystem.
              </p>
            </div>

            <ol className="timeline">
              {experience.map((job) => (
                <li className="job" key={job.company}>
                  <span className="job-logo" aria-hidden="true">
                    {job.initials}
                  </span>

                  <div className="job-body">
                    <div className="job-head">
                      <div>
                        <h3>{job.title}</h3>
                        <p className="job-company">
                          {job.company} · {job.location}
                        </p>
                      </div>
                      <p className="job-dates">{job.dates}</p>
                    </div>

                    <ul className="job-points">
                      {job.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>

                    <ul className="tags" aria-label={`Technologies used at ${job.company}`}>
                      {job.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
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
              I&apos;m always happy to talk about backend architecture, real-time systems, or a tool
              that would save your team a few hours a week.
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
