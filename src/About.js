import React, { useState } from 'react';
import './About.css';

const pages = [
  {
    title: 'Hello, I’m Shubham 👋',
    body: (
      <>
        <p>
          Hello, I'm Shubham Giri, a Computer Engineering student at Terna Engineering College with a CGPA of 8.01. I enjoy building software, and I've completed projects like an Online Banking System, a multi-vendor e-commerce platform called LocalKart (PHP, MySQL), and MedAssist, an Android Smart Medication Assistant System.
        </p>
        <p>
          I'm currently working on MindWell, a digital mental health and psychological support system for students. I'm comfortable with Python, have basic exposure to Google Cloud and Firebase, and my Cyber Security honours gave me a grounding in security basics. I'm eager to grow as a developer in real-world work.
        </p>
        <p>I’m looking for Software Engineer, Web Developer, and Python Developer roles.</p>
      </>
    ),
  },
  {
    title: 'Personal Details',
    body: (
      <>
        <div className="row"><b>Name</b><span>Shubham Rajkumar Giri</span></div>
        <div className="row"><b>Location</b><span>Ghatkopar,Mumbai, India</span></div>
        <div className="row">
          <b>Email</b>
          <a href="mailto:shubhamgiri729@gmail.com">shubhamgiri729@gmail.com</a>
        </div>
        <div className="row"><b>Looking for</b><span>Software Engineer · Web · Python roles</span></div>
      </>
    ),
  },
  {
    title: 'Education 🎓',
    body: (
      <>
        <div className="row"><b>Degree</b><span>B.E. Computer Engineering</span></div>
        <div className="row"><b>College</b><span>Terna Engineering College, Mumbai University</span></div>
        <div className="row"><b>Honours</b><span>Cyber Security</span></div>
        <div className="row"><b>CGPA</b><span>8.01</span></div>
        <div className="row"><b>HSC</b><span>65.59%</span></div>
        <div className="row"><b>SSC</b><span>89.60%</span></div>
      </>
    ),
  },
  {
    title: 'Experience 💼',
    body: (
      <>
        <p><strong>Software Engineering Intern</strong><br />
          Halliburton, Sperry Drilling Services, Mumbai<br />
          <em>June – July 2026</em></p>
        <ul>
          <li>Built Python automation for well-folder validation</li>
          <li>Automated deliverable and EOWR report generation</li>
          <li>Produced Excel/KPI reports with Pandas and OpenPyXL</li>
        </ul>
      </>
    ),
  },
  {
    title: 'Highlights 🏆',
    body: (
      <ul>
        <li>Google Cloud Arcade: reached Legend tier (95 points)</li>
        <li>Deloitte Australia Data Analytics job simulation (Forage)</li>
        <li>Pragati 2.0 Build-it On hackathon, Team BUG HUNTERS</li>
      </ul>
    ),
  },
  {
    title: 'Tech I Work With 🛠️',
    body: (
      <div className="chips">
        {['Python', 'JavaScript', 'React', 'PHP', 'MySQL', 'Kotlin', 'Git',
          'Pandas', 'OpenPyXL', 'PyMuPDF'].map((t) => <span key={t}>{t}</span>)}
      </div>
    ),
  },
  {
    title: 'Beyond Code 🎯',
    body: (
      <>
<ul>
  <li>Creating educational content on YouTube (14.2K+ subscribers)</li>
  <li>Publishing AI-generated visuals on Adobe Stock (400+ assets)</li>
  <li>Learning beginner Japanese (600+ day streak on Duolingo)</li>
  <li>Typing speed of 50 WPM</li>
</ul>
        <a href="#contactMe" className="page-link">Let’s connect →</a>
      </>
    ),
  },
];

// each leaf: front = right-hand page, back = left-hand page of the next spread
const leaves = [
  { front: null, back: 0 }, // front of leaf 0 is the cover
  { front: 1, back: 2 },
  { front: 3, back: 4 },
  { front: 5, back: 6 },
];

function PageContent({ p, n, side }) {
  return (
    <div className="page">
      <h3>{p.title}</h3>
      {p.body}
      <span className={`page-no ${side}`}>{n}</span>
    </div>
  );
}

export default function About() {
  const [page, setPage] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const total = leaves.length;

  return (
    <section id="About" className="about">
      {/* Desktop: 3D book */}
      <div className="book-scene">
        <div className={`book ${page > 0 ? 'open' : ''}`}>
          <div className="back-cover" />
          {leaves.map((leaf, i) => {
            const flipped = page > i;
            return (
              <div
                key={i}
                className={`leaf ${flipped ? 'flipped' : ''} ${i === 0 ? 'cover-leaf' : ''}`}
                style={{ zIndex: flipped ? i + 1 : total - i }}
              >
                <div className={`face front ${i === 0 ? 'cover' : ''}`}>
                  {i === 0 ? (
                    <button className="cover-btn" onClick={() => setPage(1)} aria-label="Open the About Me book">
                      <span className="cover-icon">📖</span>
                      <h2>About Me</h2>
                      <small className="about-quote">An Engineer's life is an open book—written in code, shaped by curiosity,
                         and still adding new chapters.
                      </small>
                      <small>Click to open the cover & read the chapters</small>
                    </button>
                  ) : (
                    <PageContent p={pages[leaf.front]} n={leaf.front + 1} side="right" />
                  )}
                </div>
                <div className="face back">
                  <PageContent p={pages[leaf.back]} n={leaf.back + 1} side="left" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="book-controls">
        {page === 0 ? (
          <p className="hint">Click the book to open it</p>
        ) : (
          <>
            <button onClick={() => setPage(page - 1)}>← Previous</button>
            <span>{page} / {total}</span>
            <button onClick={() => setPage(page + 1)} disabled={page === total}>Next →</button>
            <button onClick={() => setPage(0)}>Close</button>
          </>
        )}
        </div>
    </section>
  );
}