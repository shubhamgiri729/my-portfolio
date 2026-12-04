import React, { useState, useRef } from "react";
import './certificate.css';
import FilterBar from './FilterBar.js';

import DeloitteCert from "./certificates/Deloitte Australia’s Data Analytics job simulation on Forage-1.png";
import SimplilearnCert from "./certificates/Introduction to Front End Development.png";
import KotlinAndroidCert from "./certificates/Kotlin Android Development.jpg";
import AgenticAISeminarCert from "./certificates/Agentic AI Seminar by TEC CSI Commite.jpeg";
import ResponsiveWebCert from "./certificates/Responsive Web Design Certification.jpeg";
import HackwinCert from "./certificates/hackwin seminar participation.png";
import UnixAICert from "./certificates/Unix For AI Minds.png";
import AutonomousAICert from "./certificates/Building Autonomous AI Agent Seminar.png";
import SqlAdvancedCert from "./certificates/sql advanced certificate hackerrank.png";
import BuildItOnCert from "./certificates/Build-it ON participation certificate.pdf";
import AIRoboticsCert from "./certificates/AI and Robotics Webinar Macky's Tech.jpeg";
import AgenticAIStarterCert from "./certificates/Agentic AI Starter Course with Certification.jpeg";
import PythonCertificate from "./certificates/Python Certification.png";
import Mongodbcert from "./certificates/From Relational Model (SQL) to MongoDBs.pdf";
import HalliInternCert from "./certificates/Shubham_Giri_Internship_Certificate.jpeg";
import typingCert from "./certificates/Typing Speed Certificate.png";

const certificatesData = [

    {
        title: "Internship Certificate",
        org: "Halliburton Sperry Drilling Services",
        type: "Internship",
        time: "June 2026",
        category: "Experience",
        link: HalliInternCert
    },


    {
        title: "Deloitte Australia’s Data Analytics job simulation",
        org: "Forage",
        type: "Completion",
        time: "Dec 2025",
        category: "Experience",
        link: DeloitteCert
    },
    {
        title: "Build-it ON Hackathon",
        org: "Unstop",
        type: "Hackathon Participation",
        time: "March 2026",
        category: "Experience",
        link: BuildItOnCert
    },
    {
        title: "Google Cloud Arcade",
        org: "Google Cloud",
        type: "Skill Badges",
        time: "Dec 2025",
        category: "Achievements",
        link: "https://www.skills.google/public_profiles/f5667ea6-ed64-4ac0-9546-ce0a5d140fd3"
    },
    {
        title: "SQL Advanced Certificate",
        org: "HackerRank",
        type: "Accomplishment",
        time: "March 2026",
        category: "Achievements",
        link: SqlAdvancedCert
    },
    {
        title: "Python Certification",
        org: "FreeCodeCamp",
        type: "Completion",
        time: "June 2026",
        category: "Courses",
        link: PythonCertificate
    },
    {
        title: "Responsive Web Design Certification",
        org: "FreeCodeCamp",
        type: "Completion",
        time: "March 2026",
        category: "Courses",
        link: ResponsiveWebCert
    },
    {
        title: "Kotlin Android Development",
        org: "Udemy",
        type: "Completion",
        time: "Jan 2026",
        category: "Courses",
        link: KotlinAndroidCert
    },
    {
        title: "Introduction to Front End Development",
        org: "Simplilearn",
        type: "Completion",
        time: "Jan 2026",
        category: "Courses",
        link: SimplilearnCert
    },

    {
        title: "From Relational Model (SQL) to MongoDB",
        org: "MongoDB",
        type: "Completion",
        time: "sep 2026",
        category: "Courses",
        link: Mongodbcert
    },

    {
        title: "Typing Speed Certificate",
        org: "TypingTest.me",
        type: "Accomplishment",
        time: "Aug 2026",
        category: "Achievements",
        link: typingCert
    },

    {
        title: "Agentic AI Starter Course with Certification",
        org: "Saumya Singh",
        type: "Appreciation",
        time: "April 2026",
        category: "Courses",
        link: AgenticAIStarterCert
    },
    {
        title: "Agentic AI Seminar",
        org: "TEC CSI Committee",
        type: "Seminar Participation",
        time: "Feb 2026",
        category: "Events",
        link: AgenticAISeminarCert
    },
    {
        title: "Building Autonomous AI Agent Seminar",
        org: "TEC Alumni Committee",
        type: "Seminar Participation",
        time: "March 2026",
        category: "Events",
        link: AutonomousAICert
    },
    {
        title: "Hackwin Seminar",
        org: "TEC ISTE Committee",
        type: "Seminar Participation",
        time: "Feb 2026",
        category: "Events",
        link: HackwinCert
    },
    {
        title: "Unix For AI Minds",
        org: "AIBL",
        type: "Participation",
        time: "Feb 2026",
        category: "Events",
        link: UnixAICert
    },
    {
        title: "AI and Robotics Webinar",
        org: "Macky's Society",
        type: "Webinar Participation",
        time: "March 2026",
        category: "Events",
        link: AIRoboticsCert
    }
];

const categories = [...new Set(certificatesData.map((c) => c.category))];

export default function Certificate() {
    const [filter, setFilter] = useState("All"); // "All" is selected at the start
    const listRef = useRef(null);

    const change = (c) => {
        setFilter(c);
        listRef.current?.scrollTo({ left: 0 }); // back to the start of the row
    };

    const openCertificate = (url) => {
        if (url) {
            window.open(url, "_blank", "noopener,noreferrer");
        } else {
            alert("Certificate file link not configured yet.");
        }
    };

    return (
        <div id="certificate-container">
            <h1>Certifications</h1>

            <FilterBar options={categories} active={filter} onChange={change} />

            <div id="sectionContainer" ref={listRef}>
                {certificatesData.map((cert) => (
                    <section
                        key={cert.title}
                        className={`certificate-section ${
                            filter !== "All" && cert.category !== filter ? "is-hidden" : ""
                        }`}
                    >
                        <div>
                            <h2>{cert.title}</h2>
                            <p className="organization">{cert.org}</p>
                        </div>
                        <div className="sub-section">
                            <p className="type">{cert.type}</p>
                            <p className="time">{cert.time}</p>
                        </div>
                        <button type="button" onClick={() => openCertificate(cert.link)}>
                            View Certificate
                        </button>
                    </section>
                ))}
            </div>
        </div>
    );
}