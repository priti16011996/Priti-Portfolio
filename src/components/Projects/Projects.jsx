
import React, { useRef, useEffect } from 'react';
import './Projects.css';

import Card from "../Card/Card";

import portfolio from "../../assets/Portfolio.png";
import blogify from "../../assets/Blogify.png";
import homeStay from "../../assets/HomeStay.png";
import talkATive from "../../assets/Talk-A-Tive.png";
import agent from "../../assets/Agent.png";
import proConnect from "../../assets/ProConnect.png";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

function Projects() {

    const sliderRef = useRef(null);
    const sectionRef = useRef(null);

    // Reset slider to the first project
    useEffect(() => {
        if (sliderRef.current) {
            sliderRef.current.scrollLeft = 0;
        }
    }, []);

    // Previous and Next navigation
    const scrollProjects = (direction) => {

        if (!sliderRef.current) return;

        const slider = sliderRef.current;

        const scrollAmount = slider.clientWidth * 0.8;

        slider.scrollBy({
            left: direction * scrollAmount,
            behavior: "smooth"
        });
    };

    // GSAP Animations
    useGSAP(() => {

        gsap.from("#project-heading", {
            y: 100,
            opacity: 0,
            duration: 1,

            scrollTrigger: {
                trigger: "#project-heading",
                start: "top 85%",
                toggleActions: "play none none reverse",
            },
        });

        gsap.from(".slider-wrapper", {
            y: 100,
            opacity: 0,
            duration: 1,

            scrollTrigger: {
                trigger: ".slider-wrapper",
                start: "top 85%",
                toggleActions: "play none none reverse",
            },
        });

    }, { scope: sectionRef });

    return (

        <div id="projects" ref={sectionRef}>

            {/* Project Heading */}

            <h1 id="project-heading">
                4+ Year's of Experienced in Projects
            </h1>

            {/* Project Slider */}

            <div className="slider-wrapper">

                {/* Previous Arrow */}

                <button
                    type="button"
                    className="project-arrow prev-arrow"
                    onClick={() => scrollProjects(-1)}
                    aria-label="Previous projects"
                    title="Previous Projects"
                >
                    &#10094;
                </button>

                {/* Project Cards */}

                <div className="slider" ref={sliderRef}>
                    <Card
                        title="MULTI-AGENT-AI-PLATFORM"
                        image={agent}
                        url=""
                        github="https://github.com/priti16011996/cortext-AI"
                    />
                    <Card
                        title="ProConnect"
                        image={proConnect}
                        url=""
                        github="https://github.com/priti16011996/proconnect"
                    />
                    <Card
                        title="Portfolio"
                        image={portfolio}
                        url=""
                        github="https://github.com/priti16011996/Priti-Portfolio"
                    />

                    <Card
                        title="Blogify"
                        image={blogify}
                         url=""
                        github="http://blogify-env.eba-maxykcaw.ap-south-1.elasticbeanstalk.com/blog/6a21975a3f4b43df2629f9b1"
                    />

                    <Card
                        title="Home Stay Listing"
                        image={homeStay}
                        url=""
                        github="https://homestay-chgo.onrender.com/"
                    />

                    <Card
                        title="Talk-A-Tive"
                        image={talkATive}
                        url=""
                        github="https://github.com/priti16011996/MERN-Chat-App"
                    />

                    {/* <Card
                        title="Zerodha Clone"
                        image={zerodha}
                        url="https://github.com/priti16011996/zerodha-clone"
                    /> */}

                </div>

                {/* Next Arrow */}

                <button
                    type="button"
                    className="project-arrow next-arrow"
                    onClick={() => scrollProjects(1)}
                    aria-label="Next projects"
                    title="Next Projects"
                >
                    &#10095;
                </button>

            </div>

        </div>
    );
}

export default Projects;
