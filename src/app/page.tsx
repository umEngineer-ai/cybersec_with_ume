type Topic = {
  number: string;
  title: string;
  description: string;
  icon: "shield" | "code" | "network" | "lock";
  label: string;
};

const topics: Topic[] = [
  {
    number: "01",
    title: "Cybersecurity foundations",
    description: "Learn the essential concepts, common threats, and principles behind digital security.",
    icon: "shield",
    label: "START HERE",
  },
  {
    number: "02",
    title: "Ethical hacking",
    description: "Understand authorized security testing, responsible disclosure, and safe practice.",
    icon: "code",
    label: "LEARN RESPONSIBLY",
  },
  {
    number: "03",
    title: "Network security",
    description: "Explore networks, protocols, and the ways connected systems are protected.",
    icon: "network",
    label: "UNDERSTAND SYSTEMS",
  },
  {
    number: "04",
    title: "Personal protection",
    description: "Build safer habits for your accounts, devices, identity, and everyday browsing.",
    icon: "lock",
    label: "STAY PROTECTED",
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
    visualTitle: "PAUSE.\nCHECK. PROTECT.",
  },
];

function Arrow() {
  return <span aria-hidden="true" className="arrow">↗</span>;
}

function TopicIcon({ kind }: { kind: Topic["icon"] }) {
  return (
    <svg viewBox="0 0 24 24" className="topic-svg" fill="none" aria-hidden="true">
      {kind === "shield" && (
        <path d="M12 2.8 19.2 5.6v5.2c0 5-3.1 8.5-7.2 10.4-4.1-1.9-7.2-5.4-7.2-10.4V5.6L12 2.8Z" />
      )}
      {kind === "code" && (
        <>
          <path d="m8.2 7-5 5 5 5M15.8 7l5 5-5 5M13.6 4.5l-3.2 15" />
        </>
      )}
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

export default function HomePage() {
  return (
    <>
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

          <a className="header-cta" href="/blog">Explore the guides <Arrow /></a>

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

      <main>
        <section className="hero">
          <div className="hero-grid" aria-hidden="true"></div>
          <div className="hero-glow" aria-hidden="true"></div>

          <div className="hero-inner">
            <div className="hero-content">
              <div className="eyebrow"><span className="eyebrow-line"></span> CYBERSECURITY, EXPLAINED FOR EVERYONE</div>
              <h1>Build your<br /><span>cyber confidence.</span></h1>
              <p className="hero-copy">
                Practical knowledge for a safer digital life. Understand the risks,
                learn the tools, and develop the confidence to protect what matters.
              </p>

              <div className="hero-actions">
                <a className="button button-primary" href="#learning-path">Explore learning paths <Arrow /></a>
                <a className="text-link" href="/about">Our approach <span>→</span></a>
              </div>

              <div className="hero-footnote">
                <span className="footnote-mark">01</span>
                <span>LEARN WITH CLARITY. PRACTICE RESPONSIBLY. STAY AWARE.</span>
              </div>
            </div>

            <div className="hero-visual" aria-label="Cybersecurity learning guide illustration">
              <div className="visual-topbar">
                <div className="window-controls"><i></i><i></i><i></i></div>
                <span>CYBERSECURITY FIELD GUIDE</span>
                <span className="visual-issue">ISSUE 01</span>
              </div>

              <div className="visual-body">
                <div className="visual-kicker">THE FIRST PRINCIPLE</div>
                <h2>Security starts<br />with understanding.</h2>

                <div className="visual-center">
                  <div className="radar-ring radar-ring-one"></div>
                  <div className="radar-ring radar-ring-two"></div>
                  <div className="radar-ring radar-ring-three"></div>
                  <div className="radar-cross radar-cross-one"></div>
                  <div className="radar-cross radar-cross-two"></div>
                  <div className="radar-shield">
                    <svg viewBox="0 0 48 54" fill="none" aria-hidden="true">
                      <path d="M24 3 43 10v13c0 13-8.2 22.2-19 28C13.2 45.2 5 36 5 23V10L24 3Z" />
                      <path d="m16 26 5.5 5.5L33 19" />
                    </svg>
                  </div>
                  <span className="radar-tag radar-tag-a">AWARENESS</span>
                  <span className="radar-tag radar-tag-b">DEFENCE</span>
                </div>

                <div className="visual-principles">
                  <div><b>01</b><span>Understand the risks</span><i>↗</i></div>
                  <div><b>02</b><span>Build safer habits</span><i>↗</i></div>
                  <div><b>03</b><span>Keep learning</span><i>↗</i></div>
                </div>
              </div>

              <div className="visual-bottom">
                <span>KNOWLEDGE / AWARENESS / PROTECTION</span>
                <span>CYBERSEC WITH UME</span>
              </div>
            </div>
          </div>

          <div className="hero-edge"><span>INDEPENDENT LEARNING RESOURCE</span><span>01 — 04</span></div>
        </section>

        <section className="intro-section section-wrap">
          <div className="intro-label">
            <span className="section-kicker">A CLEARER WAY TO LEARN</span>
            <span className="section-index">01 / THE APPROACH</span>
          </div>
          <div className="intro-row">
            <h2>Complex subject.<br /><span>Clear explanations.</span></h2>
            <div className="intro-copy">
              <p>
                Cybersecurity is easier to understand when every concept is broken
                into practical steps. Start with the fundamentals, connect the ideas,
                and build your knowledge at a pace that works for you.
              </p>
              <a className="under-link" href="#learning-path">Discover the learning paths <Arrow /></a>
            </div>
          </div>
        </section>

        <section className="topics-section" id="learning-path">
          <div className="section-wrap">
            <div className="section-heading">
              <div>
                <span className="section-kicker">EXPLORE THE FUNDAMENTALS</span>
                <h2>Find your starting point.</h2>
              </div>
              <span className="section-count">04 LEARNING AREAS</span>
            </div>

            <div className="topic-grid">
              {topics.map((topic) => (
                <a className="topic-card" href="/categories" key={topic.number}>
                  <div className="topic-card-head">
                    <span className="topic-number">{topic.number}</span>
                    <span className="topic-icon"><TopicIcon kind={topic.icon} /></span>
                  </div>
                  <span className="topic-label">{topic.label}</span>
                  <h3>{topic.title}</h3>
                  <p>{topic.description}</p>
                  <span className="topic-link">Explore topic <Arrow /></span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="articles-section" id="featured-articles">
          <div className="section-wrap">
            <div className="section-heading">
              <div>
                <span className="section-kicker">THE KNOWLEDGE LIBRARY</span>
                <h2>Start with the essentials.</h2>
              </div>
              <a className="under-link" href="/blog">View all articles <Arrow /></a>
            </div>

            <div className="article-grid">
              {articles.map((article) => (
                <article className="article-card" key={article.slug}>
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
              ))}
            </div>
          </div>
        </section>

        <section className="closing-section section-wrap">
          <div className="closing-panel">
            <div className="closing-orb" aria-hidden="true"></div>
            <div className="closing-copy">
              <span className="section-kicker">YOUR NEXT STEP STARTS HERE</span>
              <h2>Make security part<br />of your everyday thinking.</h2>
              <p>Build awareness today. Strengthen your digital confidence for tomorrow.</p>
            </div>
            <a className="button button-light" href="/blog">Start exploring <Arrow /></a>
            <span className="closing-index">CYBERSEC WITH UME / 2026</span>
          </div>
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
