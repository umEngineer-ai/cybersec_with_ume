const topics = [
  { number: "01", title: "Cybersecurity basics", description: "Build a strong foundation and understand the language of security.", icon: "◈" },
  { number: "02", title: "Ethical hacking", description: "Explore authorized security testing and responsible disclosure.", icon: "⌘" },
  { number: "03", title: "Network security", description: "Understand networks, protocols, and how systems are protected.", icon: "⌁" },
  { number: "04", title: "Online safety", description: "Practical ways to protect your accounts, devices, and privacy.", icon: "⛨" },
];

const articles = [
  { category: "FOUNDATIONS", read: "6 MIN READ", title: "What Is Cybersecurity? A Beginner-Friendly Guide", description: "Understand what cybersecurity means, why it matters, and the core areas that keep our digital world safer.", slug: "what-is-cybersecurity" },
  { category: "ETHICAL HACKING", read: "8 MIN READ", title: "What Is Ethical Hacking?", description: "Learn how authorized security professionals find weaknesses and help organizations fix them.", slug: "what-is-ethical-hacking" },
  { category: "ONLINE SAFETY", read: "5 MIN READ", title: "How to Recognize a Phishing Message", description: "Spot common warning signs before a suspicious message puts your personal information at risk.", slug: "recognize-phishing" },
];

function Arrow() {
  return <span aria-hidden="true" className="arrow">↗</span>;
}

export default function HomePage() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="/" aria-label="CyberSec with Ume home">
          <span className="brand-mark">C<span>.</span></span>
          <span>CyberSec <em>with Ume</em></span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a className="active" href="/">Home</a>
          <a href="/blog">Blog</a>
          <a href="/categories">Topics</a>
          <a href="/about">About</a>
        </nav>
        <a className="header-cta" href="/blog">Explore articles <Arrow /></a>
        <details className="mobile-nav">
          <summary aria-label="Open navigation"><span></span><span></span></summary>
          <nav aria-label="Mobile navigation">
            <a href="/">Home</a><a href="/blog">Blog</a><a href="/categories">Topics</a><a href="/about">About</a>
          </nav>
        </details>
      </header>

      <main>
        <section className="hero">
          <div className="hero-grid" aria-hidden="true"></div>
          <div className="hero-content">
            <div className="eyebrow"><span className="status-dot"></span> YOUR CYBERSECURITY LEARNING SPACE</div>
            <h1>Understand the digital world.<br /><span>Stay one step ahead.</span></h1>
            <p className="hero-copy">Clear, practical cybersecurity knowledge for curious beginners. Learn how threats work, how to protect yourself, and how to build skills that matter.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="/blog">Start learning <Arrow /></a>
              <a className="text-link" href="/about">Meet the author <span>→</span></a>
            </div>
            <div className="hero-note"><span className="note-line"></span> Learn cybersecurity. Understand threats. Stay protected.</div>
          </div>
          <div className="hero-art" aria-label="Abstract cybersecurity shield illustration">
            <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
            <div className="shield"><div className="shield-inner"><span className="shield-lock">⌑</span><span className="shield-word">SECURE</span></div></div>
            <span className="float-tag tag-top"><i></i> SYSTEM SECURE</span>
            <span className="float-tag tag-bottom"><b>01</b> KNOWLEDGE IS YOUR FIRST DEFENCE</span>
            <span className="art-cross cross-one">+</span><span className="art-cross cross-two">+</span>
          </div>
          <div className="hero-bottom"><span>01 / LEARN</span><span>KNOWLEDGE · AWARENESS · PROTECTION</span></div>
        </section>

        <section className="intro section-wrap">
          <div className="section-kicker">A CLEARER WAY TO LEARN</div>
          <div className="intro-row">
            <h2>Cybersecurity can feel complex.<br /><span>Learning it shouldn’t.</span></h2>
            <p>Whether you are taking your first steps or exploring a new skill, find straightforward explanations and useful learning paths—without unnecessary jargon.</p>
          </div>
        </section>

        <section className="topics-section section-wrap">
          <div className="section-heading"><div><div className="section-kicker">EXPLORE THE FUNDAMENTALS</div><h2>Choose your learning path.</h2></div><a className="under-link" href="/categories">All topics <Arrow /></a></div>
          <div className="topic-grid">
            {topics.map((topic) => (
              <a className="topic-card" href="/categories" key={topic.number}>
                <div className="topic-top"><span>{topic.number} / 04</span><span className="topic-icon">{topic.icon}</span></div>
                <h3>{topic.title}</h3><p>{topic.description}</p><span className="card-arrow"><Arrow /></span>
              </a>
            ))}
          </div>
        </section>

        <section className="articles-section">
          <div className="section-wrap">
            <div className="section-heading"><div><div className="section-kicker">THE LATEST KNOWLEDGE</div><h2>Start with the essentials.</h2></div><a className="under-link" href="/blog">View all articles <Arrow /></a></div>
            <div className="article-grid">
              {articles.map((article, index) => (
                <article className="article-card" key={article.slug}>
                  <a className="article-visual" href={`/blog/${article.slug}`}>
                    <span className="visual-index">0{index + 1}</span><span className="visual-symbol">{index === 0 ? "◈" : index === 1 ? "⌘" : "⌁"}</span><span className="visual-label">CYBERSECURITY / FIELD NOTES</span>
                  </a>
                  <div className="article-meta"><span>{article.category}</span><span>{article.read}</span></div>
                  <h3><a href={`/blog/${article.slug}`}>{article.title}</a></h3>
                  <p>{article.description}</p>
                  <a className="read-link" href={`/blog/${article.slug}`}>Read article <Arrow /></a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="closing section-wrap">
          <div><div className="section-kicker">YOUR JOURNEY STARTS HERE</div><h2>Make the digital world<br /><span>a little less mysterious.</span></h2></div>
          <a className="button button-primary" href="/blog">Explore the blog <Arrow /></a>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="/"><span className="brand-mark">C<span>.</span></span><span>CyberSec <em>with Ume</em></span></a>
        <p>Learn cybersecurity. Understand threats. Stay protected.</p>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} CyberSec with Ume</span><div><a href="/privacy-policy">Privacy</a><a href="/disclaimer">Disclaimer</a><a href="/contact">Contact</a></div><span>BUILT FOR CURIOUS MINDS.</span></div>
      </footer>
    </>
  );
}
