"use client";

import { useState } from "react";
import { ArrowUpRight, Database, Sparkles, Workflow } from "lucide-react";
import { FaPython, FaRobot } from "react-icons/fa";
import {
  SiDjango, SiFastapi, SiNextdotjs, SiOpencv, SiPytorch, SiReact, SiScikitlearn,
} from "react-icons/si";
import { projects } from "@/data/projects";

const skills = [
  {
    name: "Python", category: "Programming", icon: <FaPython />, color: "#63c7ff",
    work: "I split Trip Geni’s Python backend into services for destination lookup, itinerary generation, and fallback plans.",
    project: "trip-geni",
  },
  {
    name: "Django REST Framework", category: "Backend", icon: <SiDjango />, color: "#62dbae",
    work: "I built APIs that let tenants report hazards, landlords submit repair evidence, and inspectors resolve disputes.",
    project: "saferent",
  },
  {
    name: "SQL & PostgreSQL", category: "Backend", icon: <Database />, color: "#85baff",
    work: "I used the Haversine formula in PostgreSQL to filter nearby properties by distance, then added safety score filters.",
    project: "saferent",
  },
  {
    name: "FastAPI & SQLAlchemy", category: "Backend", icon: <SiFastapi />, color: "#52dbc6",
    work: "I connected Trip Geni’s web interface to Python REST endpoints for travel preferences, itineraries, and budget estimates.",
    project: "trip-geni",
  },
  {
    name: "Generative AI & RAG", category: "AI & ML", icon: <Sparkles />, color: "#ffa565",
    work: "I grounded Gemini prompts in travel data for 100+ destinations and added a fallback when the model is unavailable.",
    project: "trip-geni",
  },
  {
    name: "scikit-learn", category: "AI & ML", icon: <SiScikitlearn />, color: "#ffb451",
    work: "I evaluated a calibrated linear SVC on 1,000 held-out face images. It achieved 93.40% accuracy and a 93.31% F1 score.",
    project: "deepfake-detection",
  },
  {
    name: "OpenCV & Flask", category: "AI & ML", icon: <SiOpencv />, color: "#62e3ed",
    work: "I converted face images to 64 × 64 grayscale arrays and served the classifier through Flask. CPU inference took 7.63 ms per face.",
    project: "deepfake-detection",
  },
  {
    name: "PyTorch & Transformers", category: "AI & ML", icon: <SiPytorch />, color: "#ff805a",
    work: "I processed video in 16-frame windows and extracted audio features at 16 kHz. I’m refining how the two streams influence predictions.",
    project: "parallax",
  },
  {
    name: "React & TypeScript", category: "Frontend", icon: <SiReact />, color: "#61dafb",
    work: "I built property search filters and a safety breakdown so renters can see which reports affect each property’s score.",
    project: "saferent",
  },
  {
    name: "Next.js & JavaScript", category: "Frontend", icon: <SiNextdotjs />, color: "#f5f5f5",
    work: "I built a trip planning interface that turns a destination, budget, and travel dates into a day-by-day plan.",
    project: "trip-geni",
  },
  {
    name: "Git, GitHub & Docker", category: "Tools", icon: <Workflow />, color: "#ff9861",
    work: "I used Git for version control and Docker to run SafeRent’s Django tests against PostgreSQL.",
    project: "saferent",
  },
  {
    name: "Arduino & Robotics", category: "Robotics", icon: <FaRobot />, color: "#c8a6ff",
    work: "I combined Bluetooth commands, ultrasonic distance sensing, and servo scanning to steer a four-wheel robot around obstacles.",
    project: "smart-obstacle-robot",
  },
];

const categories = ["All", ...new Set(skills.map(skill => skill.category))];

export default function Skills() {
  const [active, setActive] = useState("All");
  const visible = skills.filter(skill => active === "All" || skill.category === active);

  return (
    <section id="skills" className="page-section skills-section">
      <div className="section-inner">
        <div className="section-header">
          <h2 className="section-title">Technical <span>Competencies &amp; Stack</span></h2>
          <p className="section-subtitle">What I built with each tool. Select a card to see the source on GitHub.</p>
        </div>
        <div className="skills-filter-bar" role="group" aria-label="Filter skills">
          {categories.map(category => (
            <button key={category} type="button" aria-pressed={active === category}
              className={`skills-filter-btn${active === category ? " active" : ""}`}
              onClick={() => setActive(category)}>
              {category}
            </button>
          ))}
        </div>
        <p className="sr-only" role="status">{visible.length} skills shown</p>
        <div className="skills-cards-grid">
          {visible.map(skill => {
            const project = projects.find(item => item.slug === skill.project);
            return (
              <a key={skill.name} href={project?.github} target="_blank" rel="noopener noreferrer"
                className="skill-card-glass" style={{ "--skill-accent": skill.color } as React.CSSProperties}>
                <div className="skill-card-top">
                  <div className="skill-card-icon" aria-hidden="true">{skill.icon}</div>
                  <span className="skill-card-badge">{skill.category}</span>
                </div>
                <h3 className="skill-card-title">{skill.name}</h3>
                <p className="skill-card-desc">{skill.work}</p>
                <span className="skill-source">{project?.title}<ArrowUpRight size={16} aria-hidden="true" />
                  <span className="sr-only"> on GitHub (opens in a new tab)</span>
                </span>
              </a>
            );
          })}
        </div>
        <p className="skill-other">Additional tools and coursework: HTML, CSS, NumPy, pandas, TensorFlow, Google Colab, and Vercel.</p>
      </div>
    </section>
  );
}
