const interests = [
  {
    number: "01",
    title: "Quadruped autonomy",
    text: "Mapping-free inspection, mission state machines, proprioceptive decisions, and repeatable physical-robot evaluation.",
  },
  {
    number: "02",
    title: "Reliable embodied systems",
    text: "Failure-aware control, latency-sensitive decisions, and honest analysis of what makes a deployed system succeed or stop.",
  },
  {
    number: "03",
    title: "EEG generalization",
    text: "Affective computing with explicit subject, session, target-access, and aggregation protocols.",
  },
];

const facts = [
  ["Affiliation", "Southeast University"],
  ["Focus", "Robotics · EEG ML"],
  ["Current", "1 preprint · 1 national award · 1 patent"],
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Hanting Suo home">
          HS<span>.</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#research">Research</a>
          <a href="#work">Work</a>
          <a href="#award">Award</a>
          <a href="#publication">Publication</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="header-link" href="https://github.com/hantingsuo">
          GitHub ↗
        </a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Hanting Suo · 索翰霆</p>
          <h1>
            Building robots that know <em>when to stop and decide.</em>
          </h1>
          <p className="lede">
            I am an undergraduate researcher at Southeast University working on
            reliable autonomous systems, quadruped inspection, and rigorous EEG
            machine learning.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#work">
              View selected work
            </a>
            <a className="button secondary" href="https://arxiv.org/abs/2607.11204">
              Read the preprint ↗
            </a>
          </div>
        </div>

        <aside className="hero-aside" aria-label="Profile summary">
          <div className="portrait-frame">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/hanting-suo.jpg"
              alt="Portrait of Hanting Suo"
              width="900"
              height="900"
            />
          </div>
          <p className="aside-label">Working principle</p>
          <p className="aside-quote">Sense clearly. Stop deliberately. Act with evidence.</p>
          <dl>
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </section>

      <section className="section research" id="research">
        <div className="section-heading">
          <p className="eyebrow">Research direction</p>
          <h2>From physical decisions to trustworthy evaluation.</h2>
        </div>
        <div className="interest-grid">
          {interests.map((interest) => (
            <article className="interest" key={interest.number}>
              <span>{interest.number}</span>
              <h3>{interest.title}</h3>
              <p>{interest.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section work" id="work">
        <div className="section-heading split-heading">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2>From deployed autonomy to protocol-aware EEG systems.</h2>
          </div>
          <p>
            I describe responsibilities directly—team leadership, integration,
            deployment, experiments, and auditing—rather than using contribution
            percentages.
          </p>
        </div>

        <article className="project project-featured">
          <div className="project-copy">
            <p className="project-index">Flagship project · 2026</p>
            <h3>Stop to Decide</h3>
            <p className="project-subtitle">
              Latency-aware proprioceptive navigation primitives for mapping-free
              quadruped inspection.
            </p>
            <p>
              An integrated Unitree Go2 system spanning line following, obstacle
              avoidance, stair negotiation, platform alignment, and failure-aware
              stopping. I served as team lead and worked on system integration,
              mission-state-machine development, onboard deployment, experiments,
              and failure analysis.
            </p>
            <div className="text-links">
              <a href="https://arxiv.org/abs/2607.11204">Paper ↗</a>
              <a href="https://github.com/hantingsuo/quadruped-inspection-stack">Code ↗</a>
            </div>
          </div>
          <figure className="project-figure">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/quadruped-block-diagram.png"
              alt="Block diagram of the quadruped inspection system"
            />
            <figcaption>System architecture from the companion preprint.</figcaption>
          </figure>
        </article>

        <article className="project project-secondary">
          <div>
            <p className="project-index">Award-winning project · 2026</p>
            <h3>Cross-Subject EEG Emotion Recognition</h3>
          </div>
          <div>
            <p>
              An end-to-end competition system covering preprocessing, feature
              engineering, subject-independent evaluation, model fusion, and
              inference. The official private-test accuracy was 80%.
            </p>
            <p className="status-note">
              Sole student participant and project lead · National Second Prize
            </p>
            <div className="text-links">
              <a href="https://github.com/hantingsuo/cross-subject-eeg-emotion-recognition">
                Code ↗
              </a>
            </div>
          </div>
        </article>

        <article className="project project-secondary">
          <div>
            <p className="project-index">Ongoing research</p>
            <h3>Protocol-Aware EEG Generalization</h3>
          </div>
          <div>
            <p>
              A project on affective EEG pipelines under explicit subject, session,
              target-access, and aggregation rules. The work preserves negative
              results and separates archival compatibility from clean generalization.
            </p>
            <p className="status-note">
              Project lead · manuscript in preparation · no author-order or
              state-of-the-art claim yet
            </p>
            <div className="text-links">
              <a href="https://github.com/hantingsuo/eeg-generalization-research">Code ↗</a>
            </div>
          </div>
        </article>
      </section>

      <section className="section publication" id="award">
        <div className="section-heading">
          <p className="eyebrow">Award</p>
          <h2>National recognition</h2>
        </div>
        <article className="paper-row">
          <div className="paper-year">2026</div>
          <div>
            <h3>
              National Second Prize, 11th National College Student Biomedical
              Engineering Innovation Design Competition
            </h3>
            <p>Project: Cross-Subject EEG Emotion Recognition (脑感知情)</p>
            <p className="paper-note">
              Sole student participant and project lead · official private-test
              accuracy: 80%
            </p>
          </div>
          <a
            href="https://github.com/hantingsuo/cross-subject-eeg-emotion-recognition"
            aria-label="Open project repository"
          >
            ↗
          </a>
        </article>
      </section>

      <section className="section publication" id="publication">
        <div className="section-heading">
          <p className="eyebrow">Publication</p>
          <h2>Preprint</h2>
        </div>
        <article className="paper-row">
          <div className="paper-year">2026</div>
          <div>
            <h3>
              Stop to Decide: Latency-Aware Proprioceptive Navigation Primitives
              for Mapping-Free Quadruped Inspection
            </h3>
            <p>
              Hanting Suo*, Haonan Yan*, Liang Wang, and Aiguo Song
            </p>
            <p className="paper-note">
              *Equal contribution · arXiv:2607.11204 · submitted to Intelligent
              Service Robotics
            </p>
          </div>
          <a href="https://arxiv.org/abs/2607.11204" aria-label="Open preprint">
            ↗
          </a>
        </article>
      </section>

      <section className="section patent" id="patent">
        <div>
          <p className="eyebrow">Patent application</p>
          <h2>Camera mounting for quadruped robots</h2>
        </div>
        <div className="patent-details">
          <p className="cn-title">用于四足机器人的摄像头安装装置及四足机器人及方法</p>
          <p>
            Chinese invention patent application accepted for processing.
            Application No. <strong>202510478412.4</strong>, filed 16 April 2025.
          </p>
          <p>
            Applicant: Southeast University. Hanting Suo is the first inventor,
            followed by Haonan Yan, Xiaocheng Xu, Chengtao Ba, and Liang Wang.
          </p>
          <p className="privacy-note">
            The official notice is not published here because it contains barcodes,
            agency contact details, and administrative identifiers that are not
            useful to readers.
          </p>
        </div>
      </section>

      <section className="contact" id="contact">
        <p className="eyebrow">Contact</p>
        <h2>Interested in reliable robots or rigorous EEG evaluation?</h2>
        <p>Academic collaborations and technical conversations are welcome.</p>
        <div className="contact-links">
          <a href="mailto:213233673@seu.edu.cn">213233673@seu.edu.cn</a>
          <a href="https://github.com/hantingsuo">GitHub ↗</a>
        </div>
      </section>

      <footer>
        <p>© 2026 Hanting Suo</p>
        <p>English-first academic portfolio · 中文姓名保留</p>
      </footer>
    </main>
  );
}
