import Image from "next/image";
import {
  BrainCircuit,
  Zap,
  MapPin,
  Terminal,
  Code2,
  CheckCircle2,
  House,
} from "lucide-react";

export default function About() {
  const storyActs = [
    {
      act: "ACT 01",
      title: "Where It All Began",
      subtitle: "Robotics, Arduino & Embedded Systems",
      icon: <Zap size={20} className="story-act-icon" aria-hidden="true" />,
      description:
        "At Sainik School Kazhakootam, I studied computer science. Later, I built a Bluetooth-controlled Arduino robot that scans for obstacles before moving.",
      highlight: "Arduino and sensor control",
    },
    {
      act: "ACT 02",
      title: "Learning to evaluate models",
      subtitle: "Machine Learning, Deep Learning & CV",
      icon: <BrainCircuit size={20} className="story-act-icon" aria-hidden="true" />,
      description:
        "I earned my B.Tech in AI and Machine Learning at Mangalam College of Engineering with a minor in Robotics and Automation. My deepfake classifier reached 93.4% accuracy on 1,000 held-out images.",
      highlight: "Image classification and testing",
    },
    {
      act: "ACT 03",
      title: "Building SafeRent",
      subtitle: "Django, PostgreSQL & React",
      icon: <House size={20} className="story-act-icon" aria-hidden="true" />,
      description:
        "I designed a workflow where renters report hazards, landlords submit repair evidence, and inspectors resolve disputes. The safety score changes as reports are resolved.",
      highlight: "Role-based APIs and location search",
    },
    {
      act: "ACT 04",
      title: "Full-Stack Applied AI",
      subtitle: "Retrieval and web applications",
      icon: <Code2 size={20} className="story-act-icon" aria-hidden="true" />,
      description:
        "At Stackup Learning, I connect Python services to Next.js interfaces. In Trip Geni, I use data on more than 100 destinations to give Gemini context for travel recommendations.",
      highlight: "Python, FastAPI and TypeScript",
    },
  ];

  return (
    <section id="about" className="page-section story-section">
      <div className="section-inner">
        {/* Section Header */}
        <div className="section-header">
          <h2 className="section-title">
            About <span>Me</span>
          </h2>
        </div>

        {/* Narrative Manifesto Banner */}
        <div className="story-manifesto-card">
          <div className="story-manifesto-badge">
            <Terminal size={15} aria-hidden="true" />
            <span>ENGINEERING PRINCIPLE</span>
          </div>
          <blockquote className="story-manifesto-quote">
            &ldquo;I don&apos;t write code just to fill repositories. I build pragmatic AI systems and full-stack software that connect machine learning models with reliable real-world engineering.&rdquo;
          </blockquote>
          <div className="story-manifesto-footer">
            <span className="story-manifesto-author"> — DEVANARAYANAN V S</span>
          </div>
        </div>

        {/* Interactive Story Grid: Bio Dossier & 4 Narrative Acts */}
        <div className="story-master-grid">
          {/* Left Column: Personal Identity Dossier */}
          <div className="story-dossier-col">
            <div className="story-portrait-card">
              <div className="story-portrait-wrapper">
                <Image
                  src="/deva.png"
                  alt="Devanarayanan V S portrait"
                  width={420}
                  height={420}
                  className="story-portrait-img"
                />
              </div>
              <div className="story-portrait-info">
                <span className="story-dossier-badge">B.TECH AI &amp; ML</span>
                <h3 className="story-dossier-name">DEVANARAYANAN V S</h3>
                <p className="story-dossier-title">AI/ML &amp; Software Engineer</p>

                <div className="story-dossier-meta">
                  <span className="story-dossier-location">
                    <MapPin size={13} aria-hidden="true" />
                    <span>Kollam, Kerala, India</span>
                  </span>
                  <span className="story-meta-dot" aria-hidden="true">•</span>
                  <span>Class of 2026</span>
                </div>

                <div className="story-status-pill">
                  <span className="story-status-pulse" aria-hidden="true" />
                  <span>Available for Engineering Roles</span>
                </div>
              </div>
            </div>

            {/* Quick Metrics Cards */}
            <div className="story-metrics-stack">
              <div className="story-metric-box">
                <span className="story-metric-number">93.4%</span>
                <span className="story-metric-desc">Face classifier accuracy</span>
              </div>
              <div className="story-metric-box">
                <span className="story-metric-number">7.63ms</span>
                <span className="story-metric-desc">Per-Face CPU Inference</span>
              </div>
            </div>
          </div>

          {/* Right Column: The 4 Chronological Story Acts */}
          <div className="story-acts-col">
            <div className="story-acts-grid">
              {storyActs.map((act) => (
                <div key={act.act} className="story-act-card">
                  <div className="story-act-header">
                    <span className="story-act-tag">{act.act}</span>
                    <div className="story-act-icon-box">{act.icon}</div>
                  </div>
                  <h4 className="story-act-title">{act.title}</h4>
                  <p className="story-act-subtitle">{act.subtitle}</p>
                  <p className="story-act-description">{act.description}</p>
                  <div className="story-act-footer">
                    <CheckCircle2 size={13} className="story-act-check" aria-hidden="true" />
                    <span className="story-act-highlight">{act.highlight}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
