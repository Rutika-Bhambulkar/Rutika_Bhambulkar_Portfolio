
import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Bot,
  Menu,
  X,
  Send,
  ShieldCheck,
  Activity,
  Zap
} from 'lucide-react';

const API = import.meta.env.VITE_API_BASE_URL || 'https://rutika-bhambulkar-portfolio.onrender.com';

function App() {
  const [health, setHealth] = useState('Checking assistant service…');
  const [chatOpen, setChatOpen] = useState(true);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content:
        'Hi! I’m Ask Rutika AI. Ask me about Rutika’s experience, Java backend skills, technical strengths or career background.'
    }
  ]);
  const [question, setQuestion] = useState('');
  const [busy, setBusy] = useState(false);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    fetch(API + '/api/health')
      .then(r => (r.ok ? r.json() : Promise.reject()))
      .then(d => setHealth('Assistant API online · ' + d.status))
      .catch(() => setHealth('Assistant API not connected'));
  }, []);

  async function send() {
    if (!question.trim() || busy) return;

    const q = question;
    setQuestion('');
    setMessages(m => [...m, { role: 'user', content: q }]);
    setBusy(true);

    try {
      const r = await fetch(API + '/api/assistant/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: q })
      });

      if (!r.ok) throw new Error('Request failed');

      const d = await r.json();

      setMessages(m => [
        ...m,
        {
          role: 'assistant',
          content: d.answer || 'No answer returned.'
        }
      ]);
    } catch {
      setMessages(m => [
        ...m,
        {
          role: 'assistant',
          content:
            'I cannot reach the assistant backend right now. Please try again later.'
        }
      ]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <header className="nav">
        <a className="logo" href="#">
          RUTIKA<span>.</span>
        </a>

        <button
          className="hamb"
          onClick={() => setMobile(!mobile)}
          aria-label="Toggle navigation"
        >
          {mobile ? <X /> : <Menu />}
        </button>

        <nav className={mobile ? 'show' : ''}>
          <a href="#about" onClick={() => setMobile(false)}>About</a>
          <a href="#experience" onClick={() => setMobile(false)}>Experience</a>
          <a href="#skills" onClick={() => setMobile(false)}>Skills</a>
          <a
            href="#ask"
            onClick={() => {
              setChatOpen(true);
              setMobile(false);
            }}
          >
            Ask Rutika AI
          </a>
          <a href="#contact" onClick={() => setMobile(false)}>Contact</a>
        </nav>

        <a className="navcta" href="#ask">
          Talk to my AI ↗
        </a>
      </header>

      <main>
        {/* HERO SECTION */}
        <section className="hero">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="pulse" />
              JAVA BACKEND ENGINEERING · DISTRIBUTED SYSTEMS · AI
            </div>

            <h1>
              Building reliable
              <br />
              <em>backend systems.</em>
            </h1>

            <p className="lead">
              I’m Rutika Bhambulkar, a software engineer with 5+ years
              of experience developing enterprise applications and backend
              services. My core strengths are Java, Spring Boot, microservices,
              distributed systems and building reliable APIs.
            </p>

            <div className="actions">
              <a className="primary" href="#ask">
                Ask Rutika AI <Bot size={16} />
              </a>

              <a
                className="secondary"
                href="mailto:rutikabhambulkar08@gmail.com"
              >
                Contact me <Mail size={15} />
              </a>
            </div>

            <div className="status">
              <span className="statusdot" />
              {health}
            </div>
          </div>

          {/* PROFILE PHOTO */}
          <div className="hero-photo">
            <img
              src={`${import.meta.env.BASE_URL}rutika-profile.webp.jpeg`}
              alt="Rutika Bhambulkar"
              className="profile-photo"
            />

            <div className="photo-caption">
              <strong>Rutika Bhambulkar</strong>
              <span>Software Engineer · Java Backend & AI</span>
            </div>
          </div>
        </section>

        {/* METRICS */}
        <section className="metrics">
          <div>
            <strong>5+</strong>
            <span>Years of engineering experience</span>
          </div>
          <div>
            <strong>Java</strong>
            <span>Primary backend language</span>
          </div>
          <div>
            <strong>API</strong>
            <span>Microservices & integrations</span>
          </div>
          <div>
            <strong>AI</strong>
            <span>LLM and retrieval workflows</span>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="section">
          <div className="sectionhead">
            <div className="eyebrow">01 / PROFILE</div>
            <h2>Engineering with ownership.</h2>
          </div>

          <div className="twocol">
            <article className="panel">
              <h3>What I bring</h3>
              <ul>
                <li>Java, Spring Boot and REST API development</li>
                <li>Microservices and event-driven architecture</li>
                <li>Concurrency, performance and reliability</li>
                <li>Production debugging and root-cause analysis</li>
                <li>AI integration and LLM-assisted workflows</li>
              </ul>
            </article>

            <article className="panel">
              <h3>How I approach engineering</h3>
              <p>
                I value clear contracts, maintainable code, thoughtful testing
                and observability. I focus on understanding failure modes
                and solving problems with evidence rather than assumptions.
              </p>

              <div className="principles">
                <span><ShieldCheck />Correctness</span>
                <span><Activity />Observability</span>
                <span><Zap />Performance</span>
              </div>
            </article>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="section">
          <div className="sectionhead">
            <div className="eyebrow">02 / EXPERIENCE</div>
            <h2>Professional journey.</h2>
          </div>

          <div className="timeline">
            <div>
              <b>JPMorgan Chase</b>
              <span>Software Engineer 3 · May 2026 – Oct 2026</span>
              <p>
                Worked on enterprise pricing applications, Java services,
                Cassandra migration changes, security remediation and
                observability improvements.
              </p>
            </div>

            <div>
              <b>Red Hat</b>
              <span>Software Application Engineer · Aug 2025 – Apr 2026</span>
              <p>
                Developed cloud-native microservices, Kafka integrations
                and asynchronous processing workflows with containerized services.
              </p>
            </div>

            <div>
              <b>Tata Consultancy Services</b>
              <span>Software Engineer · Jul 2023 – Jul 2025</span>
              <p>
                Contributed to enterprise application development,
                Java/Spring services, REST APIs and frontend integration.
              </p>
            </div>

            <div>
              <b>Infosys</b>
              <span>System Engineer · Sep 2021 – May 2023</span>
              <p>
                Worked on software engineering and enterprise application delivery.
              </p>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="section">
          <div className="sectionhead">
            <div className="eyebrow">03 / TOOLKIT</div>
            <h2>Technical skills.</h2>
          </div>

          <div className="skills">
            {[
              'Java 8–21',
              'Spring Boot',
              'Spring MVC',
              'Spring Security',
              'Microservices',
              'REST APIs',
              'Apache Kafka',
              'IBM MQ',
              'PostgreSQL',
              'MySQL',
              'Oracle',
              'Cassandra',
              'MongoDB',
              'Redis',
              'Docker',
              'Kubernetes',
              'OpenShift',
              'AWS',
              'Jenkins',
              'Maven',
              'JUnit',
              'Mockito',
              'OpenTelemetry',
              'System Design',
              'Data Structures & Algorithms',
              'LLM APIs',
              'RAG',
              'MCP'
            ].map(s => <span key={s}>{s}</span>)}
          </div>
        </section>

        {/* ASK RUTIKA AI */}
        <section id="ask" className="section asksection">
          <div className="sectionhead">
            <div>
              <div className="eyebrow">04 / INTERACTIVE PROFILE</div>
              <h2>Meet Ask Rutika AI.</h2>
            </div>

            <p>
              An AI-powered portfolio assistant that can answer questions
              about my professional background, skills and experience.
            </p>
          </div>

          <div className="askintro">
            <div className="askicon">
              <Bot size={30} />
            </div>

            <div>
              <h3>Your questions, answered.</h3>
              <p>
                Ask about my Java backend experience, Spring Boot,
                microservices, Kafka, system design, previous roles
                or technical strengths.
              </p>
            </div>

            <button
              className="primary"
              onClick={() => setChatOpen(true)}
            >
              Start a conversation <ArrowUpRight size={16} />
            </button>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="contact">
          <div className="eyebrow">05 / CONTACT</div>
          <h2>Let’s connect.</h2>

          <p>
            Open to Java Backend Engineer, SDE II and Senior Software Engineer opportunities.
          </p>

          <a
            className="primary"
            href="mailto:rutikabhambulkar08@gmail.com"
          >
            Email me <Mail size={15} />
          </a>

          <a
            className="secondary"
            href="https://www.linkedin.com/in/rutika-bhambulkar-17742717b/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn <Linkedin size={15} />
          </a>

          <a
            className="secondary"
            href="https://github.com/Rutika-Bhambulkar"
            target="_blank"
            rel="noreferrer"
          >
            GitHub <Github size={15} />
          </a>
        </section>
      </main>

      <footer>
        © 2026 Rutika Bhambulkar · Professional profile and Ask Rutika AI.
      </footer>

      {/* FLOATING CHAT BUTTON */}
      <button
        className="chatfab"
        onClick={() => setChatOpen(!chatOpen)}
      >
        <Bot size={18} /> Ask Rutika AI
      </button>

      {/* CHAT WINDOW */}
      {chatOpen && (
        <div className="chatbox">
          <div className="chathead">
            <b><Bot size={17} /> Ask Rutika AI</b>
            <button onClick={() => setChatOpen(false)}>×</button>
          </div>

          <div className="chatmessages">
            {messages.map((m, i) => (
              <div className={'bubble ' + m.role} key={i}>
                {m.content}
              </div>
            ))}

            {busy && (
              <div className="bubble assistant">Thinking…</div>
            )}
          </div>

          <form
            onSubmit={e => {
              e.preventDefault();
              send();
            }}
          >
            <input
              value={question}
              onChange={e => setQuestion(e.target.value)}
              placeholder="Ask about my experience or skills…"
            />

            <button
              disabled={busy || !question.trim()}
              aria-label="Send question"
            >
              <Send size={16} />
            </button>
          </form>

          <small>
            Answers are grounded in the professional profile configured on the backend.
          </small>
        </div>
      )}
    </>
  );
}

export default App;
