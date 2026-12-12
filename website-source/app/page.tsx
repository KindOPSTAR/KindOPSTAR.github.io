import scholar from '@/data/scholar.json';
import profile from '@/data/profile.json';
import HumanDataAI from '@/components/human-data-ai';
import ResearchMap from '@/components/research-map';
import PublicationFigure from '@/components/publication-figure';

const nav = [
  ['research', 'About'],
  ['publications', 'Publications'],
  ['teaching-record', 'Teaching'],
  ['education-record', 'Background'],
  ['research-map', 'Research map'],
];
const pubs = [...profile.publications].sort(
  (a, b) =>
    Number(b.kind.match(/20\d{2}/)?.[0] || 0) -
    Number(a.kind.match(/20\d{2}/)?.[0] || 0),
);
function Paper({ paper }: { paper: (typeof pubs)[number] }) {
  return (
    <article className="paper" id={paper.id}>
      <div className="paper-aside">
        <div className="paper-meta">{paper.kind.replace(/\[.*?\] · /, '')}</div>
        <PublicationFigure
          publicationId={paper.id.replace(/^full-/, '')}
          title={paper.title}
        />
      </div>
      <div>
        <h3>
          {paper.url ? (
            <a href={paper.url}>
              {paper.title.replace('✦', '')} <span aria-hidden="true">↗</span>
            </a>
          ) : (
            paper.title.replace('✦', '')
          )}
        </h3>
        <p className="authors">
          {paper.authors
            .split(/(Zhang, H\.)/g)
            .map((part, i) =>
              part === 'Zhang, H.' ? <strong key={i}>{part}</strong> : part,
            )}
        </p>
        <p className="venue">{paper.venue}</p>
      </div>
    </article>
  );
}
export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="nav">
        <a href="#" className="wordmark" aria-label="He Albert Zhang home">
          He Zhang
        </a>
        <nav aria-label="Main navigation">
          {nav.map(([id, label]) => (
            <a href={'#' + id} key={id}>
              {label}
            </a>
          ))}
        </nav>
        <a className="contact" href={'mailto:' + profile.links.email}>
          Get in touch <span aria-hidden="true">↗</span>
        </a>
      </header>
      <main id="main">
        <section className="hero" aria-labelledby="name">
          <div className="hero-grid">
            <div>
              <h1 id="name">
                He <span>“Albert”</span> Zhang
              </h1>
              <p className="role">
                Ph.D. candidate in Informatics · Penn State
                <br />
                College of Information Sciences and Technology
              </p>
              <p className="availability">
                Human-centered AI · Human–computer interaction
              </p>
              <div className="hero-links">
                <a href={'mailto:' + profile.links.email}>Email ↗</a>
                <a href={profile.links.github}>GitHub ↗</a>
                {profile.links.scholar && (
                  <a href={profile.links.scholar}>Google Scholar ↗</a>
                )}
                {profile.links.linkedin && (
                  <a href={profile.links.linkedin}>LinkedIn ↗</a>
                )}
              </div>
            </div>
            <div className="hero-portrait">
              <img
                src="/he-zhang-portrait-nyc.jpeg"
                alt="He Albert Zhang at the NYC installation"
                width={3296}
                height={3296}
                fetchPriority="high"
              />
            </div>
          </div>
        </section>
        <section className="section about" id="research">
          <div className="section-label"><h2>About</h2></div>
          <div className="about-body">
            <p className="lead">
              I study how people can check and correct AI systems that ask questions,
              interpret evidence, and act on their behalf.
            </p>
            <p>
              At Penn State, I work with <strong>John M. Carroll</strong> and serve as a student affiliate
              of the Center for Socially Responsible Artificial Intelligence.
              In my dissertation project, <strong>AI4Qual</strong>, I build tools for interviewing
              and qualitative analysis. I study when an AI suggestion helps a researcher
              follow an unexpected idea and when it distracts them from listening.
            </p>
            <p>
              My other projects explore how people use multimodal AI for accessibility,
              how smart-home agents interpret instructions, and how touch can support relaxation in VR.
            </p>
            <details className="bio">
              <summary>
                Background & collaborations <span>+</span>
              </summary>
              {profile.about
                .filter(
                  (p) =>
                    p.startsWith('I work closely') ||
                    p.startsWith('Before Penn'),
                )
                .map((p) => (
                  <p key={p}>{p}</p>
                ))}
            </details>
          </div>
        </section>

        <section className="section publication-section" id="publications">
          <div className="section-heading">
            <div>
              <h2>Selected publications</h2>
            </div>
            <a className="text-link" href={profile.links.scholar}>Google Scholar ↗</a>
          </div>
          <div>
            {['[j.6]', '[c.15]', '[c.12]', '[p.10]'].map((code) => {
              const paper = pubs.find((p) => p.kind.startsWith(code));
              return paper ? <Paper key={paper.id} paper={paper} /> : null;
            })}
          </div>
          <details id="all-publications" className="all-publications">
            <summary>
              All publications, preprints & patents{' '}
              <span>{pubs.length} works +</span>
            </summary>
            {[2026, 2025, 2024, 2023, 2022].map((year) => (
              <div key={year} className="year-group">
                <h3 className="year">{year}</h3>
                {pubs
                  .filter((p) => p.kind.includes(String(year)))
                  .map((p) => (
                    <Paper key={p.id} paper={{ ...p, id: 'full-' + p.id }} />
                  ))}
              </div>
            ))}
          </details>
        </section>
        <details className="secondary-section" id="news">
          <summary>
            News<span aria-hidden="true">+</span>
          </summary>
          <div className="secondary-content">
            <div className="news-list">
              {profile.news.slice(0, 5).map((n, i) => (
                <article key={i}>
                  <span className="news-date">{n.date}</span>
                  <p>
                    {n.text.startsWith(n.date)
                      ? n.text.slice(n.date.length).trim()
                      : n.text}
                  </p>
                </article>
              ))}
              <details className="news-archive">
                <summary>Earlier updates +</summary>
                {profile.news.slice(5).map((n, i) => (
                  <article key={i}>
                    <span className="news-date">{n.date}</span>
                    <p>
                      {n.text.startsWith(n.date)
                        ? n.text.slice(n.date.length).trim()
                        : n.text}
                    </p>
                  </article>
                ))}
              </details>
            </div>
          </div>
        </details>
        <details className="secondary-section" id="mentoring">
          <summary>
            Teaching & community<span aria-hidden="true">+</span>
          </summary>
          <div className="secondary-content">
            <div id="teaching-record" className="community">
              <h3>Mentoring & teaching</h3>
              {profile.mentoring.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <div className="experience-list">
                {profile.mentoring.items.map((x, i) => (
                  <article key={i}>
                    <span>{x.when}</span>
                    <div>
                      <h4>{x.what}</h4>
                      <p>{x.det}</p>
                    </div>
                  </article>
                ))}
              </div>
              <details className="service">
                <summary>
                  Academic service <span>+</span>
                </summary>
                <div className="experience-list">
                  {profile.service.items.map((x, i) => (
                    <article key={i}>
                      <span>{x.when}</span>
                      <div>
                        <h4>{x.what}</h4>
                        <p>{x.det}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </details>
            </div>
          </div>
        </details>
        <details className="secondary-section" id="experience">
          <summary>
            Background<span aria-hidden="true">+</span>
          </summary>
          <div className="secondary-content">
            <div>
              <h3 className="subheading" id="education-record">Education</h3>
              <div className="experience-list">
                {profile.education.map((x) => (
                  <article key={x.what}>
                    <span>{x.when}</span>
                    <div>
                      <h4>{x.what}</h4>
                      <p>{x.det}</p>
                    </div>
                  </article>
                ))}
              </div>
              <p className="scholar-record">
                <a href={profile.links.scholar}>Google Scholar ↗</a>{' '}
                · {scholar.citations.toLocaleString('en-US')}{scholar.approximate ? '+' : ''} citations · h-index {scholar.hIndex}
                {scholar.i10Index != null && <> · i10-index {scholar.i10Index}</>}
                {' '}(<time dateTime={scholar.asOf}>{scholar.asOf}</time>)
              </p>
              <details className="service">
                <summary>
                  Awards & funding <span>+</span>
                </summary>
                <div className="experience-list">
                  {profile.awards.map((x) => (
                    <article key={x.what}>
                      <span>{x.when}</span>
                      <div>
                        <h4>{x.what}</h4>
                        <p>{x.det}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </details>
            </div>
          </div>
        </details>
        <HumanDataAI />
        <ResearchMap />
        <footer>
          <span>He “Albert” Zhang · Penn State</span>
          <a href={'mailto:' + profile.links.email}>{profile.links.email}</a>
          <a href="#">Back to top ↑</a>
        </footer>
      </main>
    </>
  );
}
