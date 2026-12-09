import me from "./img/me.jpg";

const experience = [
  {
    initials: "CW",
    title: "Senior Software Developer",
    company: "CoffeeWeb",
    location: "Bengaluru, India",
    dates: "Dec 2024 — Present",
    points: [
      "Led the migration of CoffeeWeb's monolith to independently deployable microservices behind an Ocelot API Gateway, applying Clean Architecture and CQRS — cutting p95 response time 30% by moving report generation off the request path.",
      "Built the live ICE exchange market-data pipeline — Event Hubs ingestion, normalisation on a dedicated VM worker, and real-time prices streamed to customers via Firebase Realtime Database and Firestore with FCM push alerts — sustaining 99.9% availability.",
      "Designed hot/cold storage for Coffee Reports (live data in AWS RDS with daily auto-purge, history archived to S3 over TLS), then cut monthly report load times 40% with Redis and improved SQL Server/PostgreSQL performance 25% through index redesign and Dapper.",
      "Hardened the platform with JWT authentication, RBAC for User/Admin roles, Azure Key Vault for secrets and scoped CORS policies — removing hardcoded credentials from the codebase.",
      "Built a MongoDB-backed live leaderboard for the platform's trading-game module.",
      "Lead architecture and code-review standards for a team of 10 engineers (4 junior, 6 mid-level), and re-engineered Azure DevOps CI/CD into multi-stage pipelines with automated test gates — doubling release frequency.",
    ],
    tags: ["ASP.NET Core", "Azure", "Event Hubs", "Redis", "SQL Server", "PostgreSQL", "AWS", "Firebase", "MongoDB"],
  },
  {
    initials: "RS",
    title: "Software Developer",
    company: "RelyonSoft",
    location: "Bengaluru, India",
    dates: "Oct 2021 — Oct 2024",
    points: [
      "Built GST compliance modules (GSTR-1, GSTR-2, GSTR-9) in ASP.NET Core and PostgreSQL, filing statutory returns for enterprise clients with zero rejections.",
      "Developed the TDS calculation engine for salary tax deduction, keeping calculations correct across successive Finance Act revisions.",
      "Designed the HRMS leave management module — leave types, accrual, balances and approval tracking — used across client payroll operations.",
      "Improved PostgreSQL performance through index design, query tuning and PL/pgSQL functions, splitting data access between EF Core and Dapper for high-volume filing queries.",
    ],
    tags: ["ASP.NET Core", "PostgreSQL", "EF Core", "Dapper", "PL/pgSQL"],
  },
  {
    initials: "KL",
    title: "Software Engineer Intern",
    company: "Krish Labs",
    location: "India",
    dates: "2021 · 6 months",
    points: ["Six-month software engineering internship."],
    tags: [],
  },
];

const education = [
  {
    title: "B.Tech — Computer Science & Engineering",
    school: "BITIT Institute of Technology",
    year: "2020",
  },
  {
    title: "Cyber Security Specialist",
    school: "DIAT — certified 6-month program",
    year: "2020 – 21",
  },
];

const skills = [
  {
    number: "01",
    title: "Backend & architecture",
    items: ["C# / ASP.NET Core", "REST API design", "Microservices", "CQRS", "Ocelot gateway"],
  },
  {
    number: "02",
    title: "Data & performance",
    items: ["SQL Server", "PostgreSQL", "MySQL", "MongoDB", "Redis"],
  },
  {
    number: "03",
    title: "Cloud & real-time",
    items: ["AWS (EC2, S3, RDS)", "Azure (Functions, Event Hubs)", "Firebase", "Docker"],
  },
  {
    number: "04",
    title: "Delivery & security",
    items: ["Azure DevOps CI/CD", "xUnit & k6", "OpenTelemetry", "JWT / RBAC"],
  },
];

const roles = ["Backend Engineer", "Microservices", "Real-time Systems", "Cyber Security"];

const tools = ["C# / .NET", "Azure", "AWS", "SQL Server", "PostgreSQL", "Redis", "Firebase"];

function App() {
  const year = new Date().getFullYear();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="nav">
        <div className="container nav-inner">
          <a className="brand" href="#top" aria-label="B Phani Kumar — home">
            <span className="brand-mark" aria-hidden="true">
              PK
            </span>
            <span className="brand-text">
              B Phani Kumar
              <small>Backend engineer</small>
            </span>
          </a>

          <nav className="nav-links" aria-label="Primary">
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#education">Education</a>
            <a href="#contact">Contact</a>
          </nav>

          <a className="nav-cta" href="https://github.com/phanicoffeeweb47" target="_blank" rel="noreferrer">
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
                B Phani
                <br />
                Kumar
              </h1>

              <p className="hero-lead">
                Backend engineer with 5 years building ASP.NET Core microservices — real-time market
                data, taxation and payroll platforms.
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
                <a className="btn btn-ghost" href="mailto:blvphani@gmail.com">
                  Get in touch
                </a>
              </div>

              <p className="hero-note">
                Senior Software Developer at <strong>CoffeeWeb</strong> · leading architecture for a
                10-engineer team.
              </p>
            </div>

            <div className="hero-photo">
              <div className="photo-frame">
                <img src={me} alt="Portrait of B Phani Kumar" />
                <div className="photo-badge">
                  <span>B Phani Kumar</span>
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
                Five years of backend engineering across real-time commodity trading, taxation and
                payroll — with the discipline that financial systems demand.
              </p>
            </div>

            <div className="about-grid">
              <div className="about-text">
                <p>
                  I&apos;m B Phani Kumar, a backend engineer in Bengaluru with 5 years building
                  ASP.NET Core microservices. At <strong>CoffeeWeb</strong> I led the
                  monolith-to-microservices migration and now lead architecture, code quality and
                  release process for a 10-engineer team — including the live ICE exchange
                  market-data pipeline.
                </p>
                <p>
                  Before that, at <strong>RelyonSoft</strong> I built GST compliance modules
                  (GSTR-1, GSTR-2, GSTR-9), a TDS calculation engine and an HRMS leave module used
                  across client payroll operations — work where correctness matters more than
                  cleverness. I also completed a certified cyber security program at DIAT.
                </p>
              </div>

              <dl className="facts">
                <div>
                  <dt>Based in</dt>
                  <dd>Bengaluru, India</dd>
                </div>
                <div>
                  <dt>Experience</dt>
                  <dd>5 years</dd>
                </div>
                <div>
                  <dt>Focus</dt>
                  <dd>Backend, real-time data, compliance</dd>
                </div>
                <div>
                  <dt>Education</dt>
                  <dd>B.Tech CSE, 2020</dd>
                </div>
                <div>
                  <dt>Currently</dt>
                  <dd>Senior Software Developer, CoffeeWeb</dd>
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
                Five years across real-time commodity trading and statutory compliance, mostly in
                .NET on the Azure/AWS stack.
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
                          {job.company}
                          {job.location ? ` · ${job.location}` : ""}
                        </p>
                      </div>
                      <p className="job-dates">{job.dates}</p>
                    </div>

                    <ul className="job-points">
                      {job.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>

                    {job.tags.length > 0 && (
                      <ul className="tags" aria-label={`Technologies used at ${job.company}`}>
                        {job.tags.map((tag) => (
                          <li key={tag}>{tag}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section" id="education">
          <div className="container">
            <div className="section-head">
              <div>
                <p className="kicker">Education &amp; certifications</p>
                <h2>The foundations.</h2>
              </div>
              <p>Computer science, plus a focused cyber security program.</p>
            </div>

            <ul className="edu-grid">
              {education.map((item) => (
                <li className="edu-card" key={item.title}>
                  <span className="edu-year">{item.year}</span>
                  <h3>{item.title}</h3>
                  <p>{item.school}</p>
                </li>
              ))}
            </ul>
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
              Happy to talk about backend architecture, real-time data pipelines, or
              compliance-heavy systems.
            </p>

            <div className="contact-links">
              <a className="contact-email" href="mailto:blvphani@gmail.com">
                blvphani@gmail.com <span aria-hidden="true">→</span>
              </a>
              <div className="contact-side">
                <a href="tel:+917569208757">+91 75692 08757</a>
                <a href="https://linkedin.com/in/blvphani" target="_blank" rel="noreferrer">
                  linkedin.com/in/blvphani <span aria-hidden="true">↗</span>
                </a>
                <a href="https://github.com/phanicoffeeweb47" target="_blank" rel="noreferrer">
                  github.com/phanicoffeeweb47 <span aria-hidden="true">↗</span>
                </a>
                <span>Bengaluru, India</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>© {year} B Phani Kumar</span>
          <span>Built with React · Hosted on Cloudflare Pages</span>
        </div>
      </footer>
    </>
  );
}

export default App;
