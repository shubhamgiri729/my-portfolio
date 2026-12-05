import React, { useState, useRef } from 'react';
import Github from './icons/github.svg';
import './Project.css';
import FilterBar from './FilterBar.js';

const items = [
  {
    id: 'project-0',
    category: 'Full-Stack',
    title: 'MindWell – Digital Mental Health Support System',
    summary:
      'An AI-powered web platform that gives higher-education students first-level mental wellness support and early awareness. Students chat with a conversational AI, track their mood, take assessments, and get personalized recommendations, while streaks, points, and rewards encourage regular use. When concerning patterns appear, the system suggests professional counselling, sharing summaries with counsellors only with the student’s consent.',
    tags: ['AI Chatbot', 'RoBERTa-Large', 'Sentiment Analysis', 'MySQL','React'],
    link: '',
  },
  {
    id: 'project-1',
    category: 'Android',
    title: 'MedAssist - Smart Medication Assistant System',
    summary:
      'A healthcare Android application designed to assist patients and doctors with medication management. It includes features like patient and doctor dashboards, prescription tracking, and smart reminders. Built using modern technologies with backend integration and user authentication.',
    tags: ['Kotlin', 'Jetpack Compose', 'Firebase', 'Notifications'],
    link: 'https://github.com/shubhamgiri729/medAssist',
  },
  {
    id: 'project-2',
    category: 'Full-Stack',
    title: 'LocalKart E-Commerce Website',
    summary:
      'A full-stack e-commerce web application built using PHP, MySQL, HTML, CSS, and JavaScript. It allows users to browse products, add items to cart, and place orders. Includes an admin panel for product management and database integration.',
    tags: ['PHP', 'MySQL', 'JavaScript', 'AI Chatbot'],
    link: 'https://github.com/shubhamgiri729/LocalKart',
  },
  {
    id: 'project-3',
    category: 'Full-Stack',
    title: 'Online Banking System – Minor to Major Account Upgrade',
    summary:
      'A web-based banking system that enables users to convert a minor account into a major account online. Includes form submission, document upload, and unlocking features like fund transfer after successful account upgrade.',
    tags: ['PHP', 'MySQL', 'HTML/CSS'],
    link: 'https://github.com/shubhamgiri729/online-banking-system',
  },
  {
    id: 'project-4',
    category: 'Frontend',
    title: 'Calculator',
    summary:
      'A basic calculator web app built using HTML, CSS, and JavaScript. It performs standard arithmetic operations like addition, subtraction, multiplication, and division with a clean, responsive UI.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://github.com/shubhamgiri729/calculator',
  },
  {
    id: 'project-5',
    category: 'Frontend',
    title: 'Tic-Tac-Toe',
    summary:
      'A simple 2-player Tic-Tac-Toe game developed using HTML, CSS, and JS. It includes interactive gameplay, win-check logic, and real-time updates for a smooth user experience.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://github.com/shubhamgiri729/TIC-TAC-TOE',
  },
  {
    id: 'project-6',
    category: 'Frontend',
    title: 'Amazon.in Clone',
    summary:
      'A static front-end clone of Amazon’s homepage, created using HTML and CSS. It replicates the layout, header, product sections, and footer to showcase modern web UI structuring.',
    tags: ['HTML', 'CSS'],
    link: 'https://github.com/shubhamgiri729/Amazon-Replica',
  },
];

const categories = [...new Set(items.map((i) => i.category))];

export default function Project() {
  const [filter, setFilter] = useState('All'); // "All" is selected at the start
  const listRef = useRef(null);

  const change = (c) => {
    setFilter(c);
    listRef.current?.scrollTo({ left: 0 }); // back to the start of the row
  };

  return (
    <section id="Project">
      <h1 id="project-heading">My Projects</h1>

      <FilterBar options={categories} active={filter} onChange={change} />

      <div className="project" ref={listRef}>
        {items.map((item) => (
          <div
            key={item.id}
            id={item.id}
            className={`project-name ${filter !== 'All' && item.category !== filter ? 'is-hidden' : ''
              }`}
          >
            <div>
              <h2>{item.title}</h2>
              <div className="pro-summary">{item.summary}</div>
              <div className="tags">
                {item.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>

            {item.link && (
              <a href={item.link} target="_blank" rel="noreferrer" className="github-btn" aria-label={`${item.title} on GitHub`}>
                <img src={Github} alt="" className="git-link" />
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}