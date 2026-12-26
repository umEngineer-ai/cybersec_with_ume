import Reveal from "@/components/ui/Reveal";

type Topic = {
  number: string;
  title: string;
  description: string;
  icon: "shield" | "code" | "network" | "lock";
  accent: "blue" | "violet" | "mint" | "orange";
};

const topics: Topic[] = [
  {
    number: "01",
    title: "Cybersecurity basics",
    description: "Understand the core ideas, common threats, and language of digital security.",
    icon: "shield",
    accent: "blue",
  },
  {
    number: "02",
    title: "Ethical hacking",
    description: "Learn how authorized testers find weaknesses and help fix them responsibly.",
    icon: "code",
    accent: "violet",
  },
  {
    number: "03",
    title: "Network security",
    description: "Discover how devices connect, communicate, and stay protected.",
    icon: "network",
    accent: "mint",
  },
  {
    number: "04",
    title: "Online safety",
    description: "Build smarter habits to protect your accounts, devices, and personal data.",
    icon: "lock",
    accent: "orange",
  },
];

const steps = [
  { number: "01", title: "Learn the basics", description: "Get clear explanations of the concepts that matter." },
  { number: "02", title: "See how it works", description: "Connect ideas with examples from the real digital world." },
  { number: "03", title: "Practice safely", description: "Build skills in authorized labs and learning environments." },
  { number: "04", title: "Apply what you know", description: "Make more confident, security-aware decisions every day." },
];

const articles = [
  {
    number: "01",
    category: "CYBERSECURITY BASICS",
    read: "6 MIN READ",
    title: "What Is Cybersecurity?",
    description: "A friendly introduction to digital security, why it matters, and the ideas that help protect information.",
    slug: "what-is-cybersecurity",
    visual: "basics",
    label: "THE BIG PICTURE",
    symbol: "01",
  },
  {
    number: "02",
    category: "ETHICAL HACKING",
    read: "8 MIN READ",
    title: "What Is Ethical Hacking?",
    description: "Discover how security professionals test systems with permission and improve their defences.",
    slug: "what-is-ethical-hacking",
    visual: "hacking",
    label: "TEST WITH PERMISSION",
    symbol: "{ }",
  },
  {
    number: "03",
    category: "ONLINE SAFETY",
    read: "5 MIN READ",
    title: "How to Recognize Phishing",
    description: "Spot suspicious messages, check links, and protect your personal information before you click.",
    slug: "recognize-phishing",
    visual: "phishing",
    label: "PAUSE. CHECK. PROTECT.",
    symbol: "!",
  },
];

function Arrow() {
  return <span aria-hidden="true" className="arrow">↗</span>;
}

function TopicIcon({ kind }: { kind: Topic["icon"] }) {
  return (
    <svg viewBox="0 0 24 24" className="topic-svg" fill="none" aria-hidden="true">
      {kind === "shield" && (
        <>
          <path d="M12 2.8 19.2 5.6v5.2c0 5-3.1 8.5-7.2 10.4-4.1-1.9-7.2-5.4-7.2-10.4V5.6L12 2.8Z" />
          <path d="m8.8 12.2 2.1 2.1 4.4-4.5" />
        </>
      )}
      {kind === "code" && <><path d="m8.2 7-5 5 5 5M15.8 7l5 5-5 5M13.6 4.5l-3.2 15" /></>}
      {kind === "network" && (
        <>
          <circle cx="12" cy="5" r="2.2" />
          <circle cx="5" cy="18" r="2.2" />
          <circle cx="19" cy="18" r="2.2" />
          <path d="m10.9 7-4.8 9M13.1 7l4.8 9M7.3 18h9.4" />
        </>
      )}
      {kind === "lock" && (
        <>
          <rect x="4.5" y="10" width="15" height="11" rx="2" />
          <path d="M8 10V7a4 4 0 1 1 8 0v3M12 14v3" />
        </>
      )}
    </svg>
  );
}

function HeroArtwork() {
  return (
    <div className="hero-artwork" aria-label="Illustration showing digital security layers">
      <div className="artwork-glow artwork-glow--blue"></div>
      <div className="artwork-glow artwork-glow--purple"></div>
      <div className="artwork-grid"></div>

      <div className="artwork-heading">
        <span>YOUR DIGITAL WORLD</span>
        <span className="artwork-heading-dot"></span>
      </div>

      <div className="artwork-orbit artwork-orbit--one"></div>
      <div className="artwork-orbit artwork-orbit--two"></div>
      <div className="artwork-orbit artwork-orbit--three"></div>

      <div className="artwork-shield">
        <svg viewBox="0 0 100 112" fill="none" aria-hidden="true">
          <path d="M50 5 89 19v27c0 29-16 47-39 61C27 93 11 75 11 46V19L50 5Z" />
          <path d="m31 54 13 13 27-29" />
        </svg>
      </div>

      <div className="artwork-node artwork-node--one"><i></i><span>PRIVACY</span></div>
      <div className="artwork-node artwork-node--two"><i></i><span>PROTECTION</span></div>
      <div className="artwork-node artwork-node--three"><i></i><span>AWARENESS</span></div>

      <div className="artwork-card artwork-card--top">
        <span className="artwork-card-icon artwork-card-icon--mint">✓</span>
        <span><b>Think before you click</b><small>A small habit. A big difference.</small></span>
      </div>

      <div className="artwork-card artwork-card--bottom">
        <span className="artwork-card-icon artwork-card-icon--purple">✳</span>
        <span><b>Knowledge is your first layer</b><small>Learn • Understand • Protect</small></span>
      </div>

      <span className="artwork-star artwork-star--one">✳</span>
      <span className="artwork-star artwork-star--two">✳</span>
      <span className="artwork-index">FIG. 001 / DIGITAL AWARENESS</span>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>

      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="/" aria-label="CyberSec with Ume home">
            <span className="brand-mark"><span>C</span><i>.</i></span>
            <span className="brand-name">CyberSec <em>with Ume</em></span>
          </a>

          <nav className="desktop-nav" aria-label="Main navigation">
            <a className="active" href="/">Home</a>
            <a href="/blog">Blog</a>
            <a href="/categories">Topics</a>
            <a href="/about">About</a>
          </nav>

          <a className="header-cta" href="/blog">Explore the blog <Arrow /></a>

          <details className="mobile-nav">
            <summary aria-label="Open navigation"><span></span><span></span></summary>
            <nav aria-label="Mobile navigation">
              <a href="/">Home</a>
              <a href="/blog">Blog</a>
              <a href="/categories">Topics</a>
              <a href="/about">About</a>
            </nav>
          </details>
        </div>
      </header>

      <main id="main-content">
        <section className="hero">
          <div className="hero-wash hero-wash--one"></div>
          <div className="hero-wash hero-wash--two"></div>

          <div className="hero-inner">
            <div className="hero-copy-block">
              <div className="eyebrow"><span className="eyebrow-mark"></span> A FRIENDLIER WAY TO LEARN CYBERSECURITY</div>
              <h1>Make sense of<br /><span>cybersecurity.</span></h1>
              <p className="hero-description">
                Understand the digital world without getting lost in jargon.
                Explore practical guides, learn how threats work, and build
                safer habits one step at a time.
              </p>

              <div className="hero-actions">
                <a className="button button-primary" href="#learning-path">Explore learning paths <Arrow /></a>
                <a className="text-link" href="/blog">Read the latest guides <span>→</span></a>
              </div>

              <div className="hero-points">
                <span><i className="point-check">✓</i> Clear explanations</span>
                <span><i className="point-check">✓</i> Responsible learning</span>
                <span><i className="point-check">✓</i> Beginner friendly</span>
              </div>
            </div>

            <HeroArtwork />
          </div>

          <div className="hero-foot">
            <span>LEARN WITH CLARITY. PRACTICE WITH PURPOSE.</span>
            <span>SCROLL TO EXPLORE <b>↓</b></span>
          </div>
        </section>

        <section className="intro-section section-wrap">
          <Reveal className="section-kicker">A CLEARER WAY TO LEARN</Reveal>
          <div className="intro-grid">
            <Reveal>
              <h2>Not more noise.<br /><span>More understanding.</span></h2>
            </Reveal>
            <Reveal delay={100}>
              <p>
                Cybersecurity is a big subject, but learning it doesn't have to be
                overwhelming. We break important ideas into useful explanations
                that help you understand what is happening—and what you can do about it.
              </p>
              <a className="under-link" href="/about">Discover our approach <Arrow /></a>
            </Reveal>
          </div>

          <div className="value-row">
            <Reveal delay={0}>
              <div className="value-item"><span className="value-icon value-icon--blue">◎</span><div><b>Understand the why</b><p>Build real understanding, not memorized definitions.</p></div></div>
            </Reveal>
            <Reveal delay={80}>
              <div className="value-item"><span className="value-icon value-icon--violet">⌘</span><div><b>Learn by exploring</b><p>Connect concepts with tools and everyday examples.</p></div></div>
            </Reveal>
            <Reveal delay={160}>
              <div className="value-item"><span className="value-icon value-icon--mint">↗</span><div><b>Practice responsibly</b><p>Develop skills in safe, authorized environments.</p></div></div>
            </Reveal>
          </div>
        </section>

        <section className="topics-section" id="learning-path">
          <div className="section-wrap">
            <Reveal className="section-heading">
              <div>
                <span className="section-kicker">FIND YOUR STARTING POINT</span>
                <h2>Explore the world of cyber.</h2>
                <p>Choose a topic that interests you. We'll help you make sense of it.</p>
              </div>
              <a className="under-link" href="/categories">All topics <Arrow /></a>
            </Reveal>

            <div className="topic-grid">
              {topics.map((topic, index) => (
                <Reveal key={topic.number} delay={index * 75}>
                  <a className={`topic-card topic-card--${topic.accent}`} href="/categories">
                    <div className="topic-top"><span>{topic.number} <i>/ 04</i></span><span className="topic-icon"><TopicIcon kind={topic.icon} /></span></div>
                    <h3>{topic.title}</h3>
                    <p>{topic.description}</p>
                    <span className="topic-link">Explore topic <Arrow /></span>
                    <span className="topic-watermark" aria-hidden="true">{topic.number}</span>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="learning-section">
          <div className="section-wrap learning-layout">
            <Reveal className="learning-intro">
              <span className="section-kicker">A SIMPLE PATH FORWARD</span>
              <h2>Learn a little.<br /><span>Understand a lot.</span></h2>
              <p>Build your knowledge in a way that feels clear, practical, and easy to revisit.</p>
              <a className="under-link" href="/blog">Start with a guide <Arrow /></a>
            </Reveal>
            <div className="learning-steps">
              {steps.map((step, index) => (
                <Reveal key={step.number} delay={index * 70}>
                  <div className="learning-step">
                    <span className="step-number">{step.number}</span>
                    <div><h3>{step.title}</h3><p>{step.description}</p></div>
                    <span className="step-arrow">↗</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="articles-section">
          <div className="section-wrap">
            <Reveal className="section-heading">
              <div>
                <span className="section-kicker">THE KNOWLEDGE LIBRARY</span>
                <h2>Good places to begin.</h2>
                <p>Start with the essentials and build your understanding one guide at a time.</p>
              </div>
              <a className="under-link" href="/blog">Visit the blog <Arrow /></a>
            </Reveal>

            <div className="article-grid">
              {articles.map((article, index) => (
                <Reveal key={article.slug} delay={index * 90}>
                  <article className="article-card">
                    <a className={`article-art article-art--${article.visual}`} href={`/blog/${article.slug}`} aria-label={`Read ${article.title}`}>
                      <span className="art-label">CYBERSECURITY / FIELD NOTES</span>
                      <span className="art-symbol">{article.symbol}</span>
                      <span className="art-caption">{article.label}</span>
                      <span className="art-number">{article.number}</span>
                      <span className="art-orbit art-orbit--one"></span>
                      <span className="art-orbit art-orbit--two"></span>
                    </a>
                    <div className="article-body">
                      <div className="article-meta"><span>{article.category}</span><span>{article.read}</span></div>
                      <h3><a href={`/blog/${article.slug}`}>{article.title}</a></h3>
                      <p>{article.description}</p>
                      <a className="read-link" href={`/blog/${article.slug}`}>Read the guide <Arrow /></a>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="closing-section section-wrap">
          <Reveal className="closing-panel">
            <div className="closing-decoration closing-decoration--one"></div>
            <div className="closing-decoration closing-decoration--two"></div>
            <div className="closing-content">
              <span className="section-kicker">YOUR NEXT STEP STARTS HERE</span>
              <h2>A safer digital world<br />starts with understanding.</h2>
              <p>Explore the guides. Ask better questions. Build confidence with every concept.</p>
            </div>
            <a className="button button-white" href="/blog">Start learning <Arrow /></a>
          </Reveal>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <a className="brand footer-brand" href="/">
            <span className="brand-mark"><span>C</span><i>.</i></span>
            <span className="brand-name">CyberSec <em>with Ume</em></span>
          </a>
          <p>Learn cybersecurity. Understand threats. Stay protected.</p>
          <a className="footer-top-link" href="#">Back to top ↑</a>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} CyberSec with Ume. All rights reserved.</span>
          <div><a href="/privacy-policy">Privacy</a><a href="/disclaimer">Disclaimer</a><a href="/contact">Contact</a></div>
          <span>BUILT FOR CURIOUS MINDS.</span>
        </div>
      </footer>
    </>
  );
}
