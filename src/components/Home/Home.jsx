
import React from "react";
import "./Home.css";

import profile from "../../assets/profile.jpeg";

import { TypeAnimation } from "react-type-animation";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

function Home() {

    useGSAP(() => {

        const tl = gsap.timeline();

        tl.from(".hero-intro", {
            y: 30,
            opacity: 0,
            duration: 0.7
        })
            .from(".hero-name", {
                y: 50,
                opacity: 0,
                duration: 0.9
            })
            .from(".hero-role", {
                y: 30,
                opacity: 0,
                duration: 0.7
            })
            .from(".hero-description", {
                y: 20,
                opacity: 0,
                duration: 0.6
            })
            .from(".hero-actions", {
                y: 20,
                opacity: 0,
                duration: 0.6
            });

        gsap.from(".hero-image", {
            x: 100,
            opacity: 0,
            duration: 1.2,
            ease: "power3.out"
        });

    });

    return (
        <section id="home">

            <div className="home-container">

                {/* Left Content */}

                <div className="left-home">

                    <div className="home-details">

                        <p className="hero-intro">
                            HELLO, I'M
                        </p>

                        <h1 className="hero-name">
                            Priti <span>Maurya</span>
                        </h1>

                        <h2 className="hero-role">
                            <TypeAnimation
                                sequence={[
                                    "Full Stack Developer",
                                    2000,
                                    "MERN Stack Developer",
                                    2000,
                                    "Agentic AI Developer",
                                    2000,
                                    "Backend & API Developer",
                                    2000,
                                    "AI Integration Developer",
                                    2000,
                                    "Node.js Developer",
                                    2000
                                ]}
                                wrapper="span"
                                speed={50}
                                repeat={Infinity}
                            />
                        </h2>
                        <div className="hero-tech-stack">
                            MERN | Agentic AI | RAG | Microservices
                            | Distributed Systems
                        </div>
                        <p className="hero-description">
                            Full Stack Developer specializing in MERN Stack,
                            Agentic AI, RAG pipelines, Vector Databases,
                            MCP integrations, Microservices and Distributed
                            Systems. Building scalable applications and
                            intelligent AI-powered solutions.
                        </p>

                        <div className="hero-actions">

                            <a href="https://www.linkedin.com/in/priti-maurya16/" target="_blank"
                                rel="noopener noreferrer" className="btn">
                                Hire Me
                            </a>

                            <a
                                href="https://github.com/priti16011996"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-outline"
                            >
                                View GitHub
                            </a>

                        </div>

                    </div>

                </div>

                {/* Right Profile Image */}

                <div className="right-home">

                    <div className="profile-wrapper">

                        <div className="profile-glow"></div>

                        <img
                            src={profile}
                            alt="Priti Maurya - Full Stack Developer"
                            className="hero-image"
                        />

                    </div>

                </div>

            </div>

        </section>
    );
}

export default Home;
