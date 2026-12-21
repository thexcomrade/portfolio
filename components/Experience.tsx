import Image from "next/image";
import {
  FaCheckCircle,
  FaCalendarAlt,
  FaLaptopCode,
  FaCogs,
} from "react-icons/fa";

const skills = [
  "Python",
  "FastAPI",
  "Next.js",
  "TypeScript",
  "RAG Pipelines",
  "Machine Learning",
  "REST APIs",
  "OpenAI & Gemini",
];

export default function Experience() {
  return (
    <section id="experience" className="page-section experience-section">
      <div className="section-inner">
        {/* Section Heading */}
        <div className="section-header">
          <h2 className="section-title">
            Professional <span>Experience</span>
          </h2>

          <p className="section-subtitle">
            My internship combines Python backend development with applied AI.
          </p>
        </div>

        {/* Master Unified Glass Container */}
        <div className="experience-master-card">
          {/* Top Integrated Status Header */}
          <div className="exp-master-header">
            <div className="exp-status-live">
              <span className="live-pulse-dot" />
              <span>CURRENTLY WORKING • TECHNOPARK, KERALA</span>
            </div>

            <div className="exp-company-brand">
              <span className="brand-dot" />
              STACKUP LEARNING
            </div>
          </div>

          {/* Master Content Layout Grid */}
          <div className="exp-master-grid">
            {/* Left Content Side */}
            <div className="exp-info-col">
              <h3 className="exp-company-name">
                Stackup Learning
              </h3>

              <div className="exp-role-badge">
                <span>Software Engineer Intern</span>

                <span className="exp-date-tag">
                  <FaCalendarAlt />
                  August 2026 - Present (6-Month Internship)
                </span>
              </div>

              <p className="exp-summary-text">
                I develop REST APIs with FastAPI and connect them to Next.js and TypeScript interfaces. I integrated the OpenAI API into a retrieval pipeline that uses curated destination data to answer travel questions.
              </p>

              {/* Skills Tags */}
              <div className="exp-skills-flex">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="exp-skill-pill"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Mini Focus Cards */}
              <div className="exp-focus-cards">
                <div className="exp-focus-card">
                  <div className="focus-card-icon">
                    <FaLaptopCode />
                  </div>

                  <div>
                    <h4>Tourism RAG &amp; LLM Pipelines</h4>

                    <p>
                      Retrieving relevant destination information before generating an itinerary.
                    </p>
                  </div>
                </div>

                <div className="exp-focus-card">
                  <div className="focus-card-icon">
                    <FaCogs />
                  </div>

                  <div>
                    <h4>Full-Stack &amp; API Integration</h4>

                    <p>
                      Connecting travel preferences from the web interface to Python endpoints.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Integrated ID Card Column */}
            <div className="exp-id-col">
              <div className="exp-id-badge-frame">
                {/* Header */}
                <div className="id-badge-top">
                  <span className="id-brand-text">
                    STACKUP
                  </span>

                  <span className="id-verified-pill">
                    <FaCheckCircle />
                    AI/ML INTERN
                  </span>
                </div>

                {/* ID Photo */}
                <div className="id-photo-wrapper">
                  <Image
                    src="/deva.png"
                    alt="Devanarayanan V S"
                    width={260}
                    height={300}
                    className="id-photo-img"
                  />

                  <div className="id-photo-shimmer" />
                </div>

                {/* Info */}
                <div className="id-meta-block">
                  <h4 className="id-name">
                    DEVANARAYANAN
                  </h4>

                  <p className="id-title">
                SOFTWARE ENGINEER INTERN
                  </p>

                  <div className="id-fields-grid">
                    <div>
                      <span className="id-field-label">
                        LOCATION
                      </span>

                      <span className="id-field-val">
                        Technopark, Trivandrum
                      </span>
                    </div>

                    <div>
                      <span className="id-field-label">
                        DOMAIN
                      </span>

                      <span className="id-field-val">
                        Artificial Intelligence
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}