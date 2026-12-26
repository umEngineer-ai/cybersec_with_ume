import Reveal from "@/components/ui/Reveal";

type Topic = {
  number: string;
  title: string;
  description: string;
  icon: "shield" | "code" | "network" | "lock";
  label: string;
  tone: string;
};

const topics: Topic[] = [
  {
    number: "01",
    title: "Cybersecurity foundations",
    description: "Understand the essentials, common threats, and the principles behind digital security.",
    icon: "shield",
    label: "START WITH THE BASICS",
    tone: "blue",
  },
  {
    number: "02",
    title: "Ethical hacking",
    description: "Explore authorized security testing, responsible disclosure, and safe practice.",
    icon: "code",
    label: "TEST RESPONSIBLY",
    tone: "violet",
  },
  {
    number: "03",
    title: "Network security",
    description: "Discover how networks communicate and how connected systems are protected.",
    icon: "network",
    label: "UNDERSTAND SYSTEMS",
    tone: "teal",
  },
  {
    number: "04",
    title: "Personal protection",
    description: "Build safer habits for your accounts, devices, identity, and everyday browsing.",
    icon: "lock",
    label: "PROTECT WHAT MATTERS",
    tone: "amber",
  },
];

const learningSteps = [
  {
    number: "01",
    title: "Understand",
    description: "Start with clear explanations of the concepts behind digital security.",
    icon: "01",
  },
  {
    number: "02",
    title: "Explore",
    description: "Connect ideas to tools, examples, and real-world security scenarios.",
    icon: "02",
  },
  {
    number: "03",
    title: "Practice safely",
    description: "Use authorized labs and defensive exercises to build practical skills.",
    icon: "03",
  },
  {
    number: "04",
    title: "Stay aware",
    description: "Turn what you learn into better decisions and safer digital habits.",
    icon: "04",
  },
];

const articles = [
  {
    number: "01",
    category: "FOUNDATIONS",
    read: "6 MIN READ",
    title: "What Is Cybersecurity?",
    description: "A clear introduction to digital security, why it matters, and the principles that protect information.",
    slug: "what-is-cybersecurity",
    visual: "foundation",
    mark: "01",
    visualTitle: "THE SECURITY\nFOUNDATION",
  },
  {
    number: "02",
    category: "ETHICAL HACKING",
    read: "8 MIN READ",
    title: "What Is Ethical Hacking?",
    description: "How authorized security professionals identify weaknesses and help make systems safer.",
    slug: "what-is-ethical-hacking",
    visual: "ethical",
    mark: "</>",
    visualTitle: "TEST WITH\nPERMISSION",
  },
  {
    number: "03",
    category: "ONLINE SAFETY",
    read: "5 MIN READ",
    title: "How to Recognize Phishing",
    description: "Learn the warning signs of suspicious messages before they put your information at risk.",
    slug: "recognize-phishing",
    visual: "safety",
    mark: "!",
    visualTitle: "PAUSE. CHECK.\nTHEN PROCEED.",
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

function ShieldVisual() {
  return (
    <div className="hero-visual" aria-label="Illustration of a digital security monitoring interface">
      <div className="visual-topbar">
        <div className="window-controls"><i></i><i></i><i></i></div>
        <span>CYBERSECURITY / FIELD GUIDE</span>
        <span className="visual-live"><i></i> LIVE LEARNING</span>
      </div>

      <div className="visual-main">
        <div className="visual-overline">YOUR DIGITAL WORLD, UNDERSTOOD</div>
        <div className="visual-title">Awareness is<br /><span>your first layer.</span></div>

        <div className="radar-scene">
          <div className="radar-ring radar-ring--outer"></div>
          <div className="radar-ring radar-ring--middle"></div>
          <div className="radar-ring radar-ring--inner"></div>
          <div className="radar-sweep"></div>
          <div className="radar-cross radar-cross--vertical"></div>
          <div className="radar-cross radar-cross--horizontal"></div>
          <div className="radar-shield">
            <svg viewBox="0 0 54 62" fill="none" aria-hidden="true">
              <path d="M27 3 48 11v15c0 15-9 25-21 32C15 51 6 41 6 26V11L27 3Z" />
              <path d="m18 29 6 6 13-14" />
            </svg>
          </div>
          <span className="radar-point radar-point--one"></span>
          <span className="radar-point radar-point--two"></span>
          <span className="radar-point radar-point--three"></span>
          <span className="radar-tag radar-tag--one">PRIVACY</span>
          <span className="radar-tag radar-tag--two">DEFENCE</span>
        </div>

        <div className="visual-readout">
          <div><span className="readout-dot readout-dot--blue"></span><span>Learn the signals</span><b>01</b></div>
          <div><span className="readout-dot readout-dot--green"></span><span>Recognize the risks</span><b>02</b></div>
          <div><span className="readout-dot readout-dot--violet"></span><span>Make safer choices</span><b>03</b></div>
        </div>
      </div>

      <div className="visual-bottom">
        <span>KNOWLEDGE / AWARENESS / PROTECTION</span>
        <span>ISSUE NO. 001</span>
      </div>

      <div className="floating-note floating-note--top"><span className="floating-note-icon">✳</span><span>THINK BEFORE YOU CLICK</span></div>
      <div className="floating-note floating-note--bottom"><span className="floating-note-check">✓</span><span>LEARN. VERIFY. PROTECT.</span></div>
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
            <a href="/categories">Learning paths</a>
            <a href="/about">About</a>
          </nav>

          <a className="header-cta" href="/blog">Explore the guides <Arrow /></a>

          <details className="mobile-nav">
            <summary aria-label="Open navigation"><span></span><span></span></summary>
            <nav aria-label="Mobile navigation">
              <a href="/">Home</a>
              <a href="/blog">Blog</a>
              <a href="/categories">Learning paths</a>
              <a href="/about">About</a>
            </nav>
          </details>
        </div>
      </header>

      <main id="main-content">
        <section className="hero">
          <div className="hero-grid" aria-hidden="true"></div>
          <div className="hero-ambient hero-ambient--one" aria-hidden="true"></div>
          <div className="hero-ambient hero-ambient--two" aria-hidden="true"></div>

          <div className="hero-inner">
            <div className="hero-content">
              <div className="eyebrow"><span className="eyebrow-pulse"></span> A FIELD GUIDE TO DIGITAL SECURITY</div>
              <h1>Stay curious.<br /><span>Stay secure.</span></h1>
              <p className="hero-copy">
                Cybersecurity can feel complicated. Here, it becomes clear.
                Learn how digital threats work, explore security tools, and build
                practical habits to protect what matters.
              </p>

              <div className="hero-actions">
                <a className="button button-primary" href="#learning-path">Find your learning path <Arrow /></a>
                <a className="text-link" href="/blog">Browse all guides <span>→</span></a>
              </div>

              <div className="hero-proof">
                <span><i className="proof-icon proof-icon--blue">✓</i> Beginner friendly</span>
                <span><i className="proof-icon proof-icon--green">✓</i> Practice responsibly</span>
                <span><i className="proof-icon proof-icon--violet">✓</i> Learn at your pace</span>
              </div>
            </div>

            <ShieldVisual />
          </div>

          <div className="hero-edge">
            <span>LEARN WITH CLARITY / PRACTICE WITH PURPOSE</span>
            <span>SCROLL TO EXPLORE <b>↓</b></span>
          </div>
        </section>

        <div className="signal-strip" aria-label="Learn, understand, practice responsibly, protect">
          <div className="signal-track">
            {[0, 1].map((copy) => (
              <div className="signal-group" key={copy} aria-hidden={copy === 1}>
                <span>LEARN</span><i>✳</i><span>UNDERSTAND</span><i>✳</i><span>PRACTICE RESPONSIBLY</span><i>✳</i><span>PROTECT</span><i>✳</i>
              </div>
            ))}
          </div>
        </div>

        <section className="intro-section section-wrap">
          <Reveal className="intro-label">
            <span className="section-kicker">A CLEARER WAY TO LEARN</span>
            <span className="section-index">01 / THE APPROACH</span>
          </Reveal>

          <div className="intro-row">
            <Reveal className="intro-heading">
              <h2>Big subject.<br /><span>Small, clear steps.</span></h2>
            </Reveal>
            <Reveal className="intro-copy" delay={120}>
              <p>
                Good security knowledge should be practical, approachable, and
                easy to use. Start with the basics, connect the ideas, then turn
                what you learn into confident everyday decisions.
              </p>
              <a className="under-link" href="/about">Get to know this learning space <Arrow /></a>
            </Reveal>
          </div>

          <Reveal className="principle-row" delay={80}>
            <div className="principle-item"><span className="principle-symbol principle-symbol--blue">◎</span><div><b>Clarity first</b><span>Understand the why, not just the what.</span></div></div>
            <div className="principle-item"><span className="principle-symbol principle-symbol--violet">⌘</span><div><b>Practical learning</b><span>Connect concepts with real examples.</span></div></div>
            <div className="principle-item"><span className="principle-symbol principle-symbol--green">↗</span><div><b>Responsible practice</b><span>Learn safely and respect permissions.</span></div></div>
          </Reveal>
        </section>

        <section className="topics-section" id="learning-path">
          <div className="section-wrap">
            <Reveal className="section-heading">
              <div>
                <span className="section-kicker">EXPLORE THE FUNDAMENTALS</span>
                <h2>Choose what you want to understand.</h2>
                <p className="section-description">Four starting points. One stronger understanding of your digital world.</p>
              </div>
              <a className="under-link" href="/categories">View all topics <Arrow /></a>
            </Reveal>

            <div className="topic-grid">
              {topics.map((topic, index) => (
                <Reveal key={topic.number} delay={index * 75}>
                  <a className={`topic-card topic-card--${topic.tone}`} href="/categories">
                    <div className="topic-card-head">
                      <span className="topic-number">{topic.number} <i>/ 04</i></span>
                      <span className="topic-icon"><TopicIcon kind={topic.icon} /></span>
                    </div>
                    <span className="topic-label">{topic.label}</span>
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

        <section className="method-section">
          <div className="section-wrap">
            <Reveal className="method-heading">
              <span className="section-kicker">A SIMPLE WAY FORWARD</span>
              <h2>Learn it. Connect it.<br /><span>Use it wisely.</span></h2>
              <p>Follow a path that takes you from first principles to useful, responsible security habits.</p>
            </Reveal>

            <div className="method-grid">
              {learningSteps.map((step, index) => (
                <Reveal key={step.number} delay={index * 90}>
                  <div className="method-card">
                    <div className="method-card-top"><span>{step.number}</span><span className="method-arrow">↗</span></div>
                    <div className="method-number">{step.icon}</div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="articles-section" id="featured-articles">
          <div className="section-wrap">
            <Reveal className="section-heading">
              <div>
                <span className="section-kicker">THE KNOWLEDGE LIBRARY</span>
                <h2>Good places to begin.</h2>
                <p className="section-description">Start with the essentials and build your understanding one guide at a time.</p>
              </div>
              <a className="under-link" href="/blog">Visit the blog <Arrow /></a>
            </Reveal>

            <div className="article-grid">
              {articles.map((article, index) => (
                <Reveal key={article.slug} delay={index * 90}>
                  <article className="article-card">
                    <a className={`article-art article-art--${article.visual}`} href={`/blog/${article.slug}`} aria-label={`Read ${article.title}`}>
                      <span className="art-label">CYBERSECURITY / FIELD NOTES</span>
                      <span className="art-mark">{article.mark}</span>
                      <span className="art-title">{article.visualTitle}</span>
                      <span className="art-index">{article.number}</span>
                      <span className="art-orbit art-orbit-one"></span>
                      <span className="art-orbit art-orbit-two"></span>
                    </a>

                    <div className="article-content">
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
            <div className="closing-orb" aria-hidden="true"></div>
            <div className="closing-copy">
              <span className="section-kicker">YOUR NEXT STEP STARTS HERE</span>
              <h2>Make security part<br />of your everyday thinking.</h2>
              <p>Build awareness today. Strengthen your digital confidence for tomorrow.</p>
            </div>
            <a className="button button-light" href="/blog">Start exploring <Arrow /></a>
            <span className="closing-index">CYBERSEC WITH UME / LEARN BY DOING</span>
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
          <div>
            <a href="/privacy-policy">Privacy</a>
            <a href="/disclaimer">Disclaimer</a>
            <a href="/contact">Contact</a>
          </div>
          <span>BUILT FOR CURIOUS MINDS.</span>
        </div>
      </footer>
    </>
  );
}
