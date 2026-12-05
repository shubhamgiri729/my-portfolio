import React, { useEffect, useRef, useState } from 'react';
import './Skills.css';
import FilterBar from './FilterBar.js';

// existing icons
import html from '../src/icons/html-5.png';
import css from '../src/icons/css-3.png';
import js from '../src/icons/js.png';
import react from '../src/icons/physics.png';
import cp from '../src/icons/c-.png';
import python from '../src/icons/python.png';
import sql from '../src/icons/database.png';
import kotlin from '../src/icons/kotlin.png';
import android from '../src/icons/android studio.png';
import GCD from '../src/icons/google cloud.png';
import github from '../src/icons/github.png';
import git from '../src/icons/git.png';
import php from '../src/icons/php.png';

// new brand icons (svg)
import xampp from '../src/icons/xampp.svg';
import vscode from '../src/icons/vscode.svg';
import oracle from '../src/icons/oracle-cloud.svg';
import compose from '../src/icons/jetpackcompose.svg';
import linux from '../src/icons/linux.svg';
import pytorch from '../src/icons/pytorch.svg';
import pandas from '../src/icons/pandas.svg';
import firebase from '../src/icons/firebase.svg';
import tailwind from '../src/icons/tailwind.svg';
import mysql from '../src/icons/mysql.svg';
import fastapi from '../src/icons/fastapi.svg';

// new generic icons (png)
import automation from '../src/icons/automation.png';
import lock from '../src/icons/lock.png';
import pdf from '../src/icons/pdf.png';
import excel from '../src/icons/excel.png';
import mlModel from '../src/icons/ml-model.png';
import llm from '../src/icons/llm.png';
import api from '../src/icons/api.png';

const skillsData = [
  // Languages
  { name: 'Python', icon: python, categories: ['Languages', 'Backend', 'AI & ML', 'Automation'] },
  { name: 'JavaScript', icon: js, categories: ['Languages', 'Frontend'] },
  { name: 'SQL', icon: sql, categories: ['Languages', 'Databases'] },
  { name: 'PHP', icon: php, categories: ['Languages', 'Backend'] },
  { name: 'Kotlin', icon: kotlin, categories: ['Languages', 'Mobile'] },
  { name: 'C Programming', icon: cp, categories: ['Languages'] },

  // Frontend
  { name: 'React JS', icon: react, categories: ['Frontend'] },
  { name: 'HTML', icon: html, categories: ['Frontend'] },
  { name: 'CSS', icon: css, categories: ['Frontend'] },
  { name: 'Tailwind CSS', icon: tailwind, categories: ['Frontend'] },

  // Backend
  { name: 'FastAPI', icon: fastapi, categories: ['Backend'] },
  { name: 'REST APIs', icon: api, categories: ['Backend'] },

  // Databases
  { name: 'MySQL', icon: mysql, categories: ['Databases', 'Backend'] },
  { name: 'Oracle SQL', icon: oracle, categories: ['Databases'] },
  { name: 'Firebase', icon: firebase, categories: ['Databases', 'Mobile'] },

  // AI & ML
  { name: 'PyTorch', icon: pytorch, categories: ['AI & ML'] },
  { name: 'RoBERTa', icon: mlModel, categories: ['AI & ML'] },
  { name: 'LLM APIs', icon: llm, categories: ['AI & ML'] },
  { name: 'Pandas', icon: pandas, categories: ['AI & ML', 'Automation'] },

  // Automation
  { name: 'Automation', icon: automation, categories: ['Automation'] },
  { name: 'OpenPyXL', icon: excel, categories: ['Automation'] },
  { name: 'PyMuPDF', icon: pdf, categories: ['Automation'] },

  // Mobile
  { name: 'Android Studio', icon: android, categories: ['Mobile', 'Tools & Cloud'] },
  { name: 'Jetpack Compose', icon: compose, categories: ['Mobile'] },

  // Security
  { name: 'Auth & RBAC', icon: lock, categories: ['Security'] },
  { name: 'CSRF Protection', icon: lock, categories: ['Security'] },

  // Tools & Cloud
  { name: 'Git', icon: git, categories: ['Tools & Cloud'] },
  { name: 'GitHub', icon: github, categories: ['Tools & Cloud'] },
  { name: 'Google Cloud', icon: GCD, categories: ['Tools & Cloud'] },
  { name: 'Linux', icon: linux, categories: ['Tools & Cloud'] },
  { name: 'VS Code', icon: vscode, categories: ['Tools & Cloud'] },
  { name: 'XAMPP', icon: xampp, categories: ['Tools & Cloud'] },
];

// explicit order controls how the filter buttons appear
const categories = [
  'Languages',
  'Frontend',
  'Backend',
  'Databases',
  'AI & ML',
  'Automation',
  'Mobile',
  'Security',
  'Tools & Cloud',
];

export default function Skills() {
  const [show, setShow] = useState(false);
  const [filter, setFilter] = useState('All');
  const skillsRef = useRef(null);
  const listRef = useRef(null);

  useEffect(() => {
    const current = skillsRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setShow(true);
      },
      { threshold: 0.2 }
    );
    if (current) observer.observe(current);
    return () => {
      if (current) observer.unobserve(current);
    };
  }, []);

  const change = (c) => {
    setFilter(c);
    listRef.current?.scrollTo({ left: 0 });
  };

  return (
    <section id="skills" ref={skillsRef}>
      <div className="skills-container">
        <h1 className="skills-heading">My Skills</h1>

        <FilterBar options={categories} active={filter} onChange={change} />

        <div className="skill-list" ref={listRef}>
          {skillsData.map((s) => (
            <div
              key={s.name}
              className={`skill ${show ? 'show' : ''} ${
                filter !== 'All' && !s.categories.includes(filter) ? 'is-hidden' : ''
              }`}
            >
              <img src={s.icon} alt={s.name} className="web" />
              <p>{s.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}