
import React, { useRef } from "react";
import "./About.css";

import Card from "../Card/Card";

import mern from "../../assets/mern.png";
import BackendDev from "../../assets/BackendDev.png";
import PHPDev from "../../assets/PHPDev.png";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

function About() {

    const aboutRef = useRef(null);

    useGSAP(() => {

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: ".about-left",
                start: "top 75%",
                toggleActions: "play none none reverse"
            }
        });

        tl.from(".about-section", {
            x: -40,
            opacity: 0,
            duration: 0.8,
            stagger: 0.25,
            ease: "power2.out"
        });

        gsap.from(".about-right", {
            x: 60,
            opacity: 0,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: ".about-right",
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        });

        gsap.from(".timeline-marker", {
            scale: 0,
            opacity: 0,
            duration: 0.6,
            stagger: 0.3,
            ease: "back.out(1.7)",
            scrollTrigger: {
                trigger: ".about-timeline",
                start: "top 80%",
                toggleActions: "play none none reverse"
            }
        });

    }, { scope: aboutRef });

    return (

        <section id="about" ref={aboutRef}>

            {/* Section Heading */}

            <div className="about-heading">

                <span>GET TO KNOW ME</span>

                <h1>
                    About <span>Me</span>
                </h1>

                <p>
                    My professional journey, education
                    and technical expertise.
                </p>

            </div>

            <div className="about-container">

                {/* LEFT SIDE */}

                <div className="about-left">

                    <div className="about-timeline">

                        {/* Personal Details */}

                        <div className="about-section">

                            <div className="timeline-marker"></div>

                            <div className="about-info">

                                <h2>Personal Details</h2>

                                <div className="info-list">

                                    <p>
                                        <span>Name</span>
                                        <strong>Priti Maurya</strong>
                                    </p>

                                    <p>
                                        <span>Designation</span>
                                        <strong>Software Developer</strong>
                                    </p>

                                    <p>
                                        <span>Experience</span>
                                        <strong>4+ years</strong>
                                    </p>

                                    <p>
                                        <span>Languages</span>
                                        <strong>Hindi, English</strong>
                                    </p>

                                </div>

                            </div>

                        </div>

                        {/* Education */}

                        <div className="about-section">

                            <div className="timeline-marker"></div>

                            <div className="about-info">

                                <h2>Education</h2>

                                <div className="education-item">

                                    <h3>MCA</h3>

                                    <p>
                                        Institute of Engineering and Technology
                                    </p>

                                    <span>Post Graduation</span>

                                </div>

                                <div className="education-item">

                                    <h3>B.Sc (Hons)</h3>

                                    <p>
                                        Banaras Hindu University
                                    </p>

                                    <span>Graduation</span>

                                </div>

                            </div>

                        </div>

                        {/* Skills */}


                        {/* Technical Skills */}

                        <div className="about-section">

                            <div className="timeline-marker"></div>

                            <div className="about-info">

                                <h2>Technical Expertise</h2>

                                <div className="skills-list">

                                    <div className="skill-group">
                                        <span>Frontend Development</span>
                                        <p>
                                            HTML5, CSS3, JavaScript, React.js,
                                            Bootstrap, Tailwind CSS
                                        </p>
                                    </div>

                                    <div className="skill-group">
                                        <span>Backend Development</span>
                                        <p>
                                            Node.js, Express.js, PHP,
                                            REST APIs, Authentication,
                                            API Integration
                                        </p>
                                    </div>

                                    <div className="skill-group">
                                        <span>Agentic AI & LLMs</span>
                                        <p>
                                            LangChain, LangGraph, AI Agents,
                                            Multi-Agent Systems, Tool Calling,
                                            Gemini, OpenAI, Groq
                                        </p>
                                    </div>

                                    <div className="skill-group">
                                        <span>RAG & Vector Databases</span>
                                        <p>
                                            Retrieval-Augmented Generation (RAG),
                                            Embeddings, Document Processing,
                                            Qdrant, Vector Search
                                        </p>
                                    </div>

                                    <div className="skill-group">
                                        <span>MCP & AI Integrations</span>
                                        <p>
                                            Model Context Protocol (MCP),
                                            AI Tool Integration,
                                            External API Integrations
                                        </p>
                                    </div>

                                    <div className="skill-group">
                                        <span>Databases & Caching</span>
                                        <p>
                                            MongoDB, MySQL, Redis,
                                            Mongoose, Database Indexing
                                        </p>
                                    </div>

                                    <div className="skill-group">
                                        <span>System Architecture</span>
                                        <p>
                                            Microservices, Distributed Systems,
                                            Scalable Architecture,
                                            Event-Driven Architecture
                                        </p>
                                    </div>

                                    <div className="skill-group">
                                        <span>Cloud & DevOps</span>
                                        <p>
                                            AWS, Docker, Git, GitHub Actions,
                                            CI/CD, Nginx, Deployment
                                        </p>
                                    </div>

                                </div>

                            </div>

                        </div>


                    </div>

                </div>

                {/* RIGHT SIDE */}

                <div className="about-right">

                    <div className="about-card">
                        <Card
                            title="MERN Stack Developer"
                            image={mern}
                        />
                    </div>

                    <div className="about-card">
                        <Card
                            title="Backend Developer"
                            image={BackendDev}
                        />
                    </div>

                    <div className="about-card">
                        <Card
                            title="PHP Developer"
                            image={PHPDev}
                        />
                    </div>

                </div>

            </div>

        </section>
    );
}

export default About;
