
import React from "react";
import "./Card.css";

function Card({
    title,
    image,
    url = "",
    github = "",
    description = "",
    technologies = []
}) {
    return (
        <article className="card">

            <h1>{title}</h1>

            <div className="hover-card">

                <img src={image} alt={`${title} preview`} />

                <div className="card-overlay">

                    <h2>{title}</h2>

                    {description && (
                        <p>{description}</p>
                    )}

                    {technologies.length > 0 && (
                        <div className="card-tech">
                            {technologies.map((tech) => (
                                <span key={tech}>{tech}</span>
                            ))}
                        </div>
                    )}

                    <div className="card-actions">

                        {url && (
                            <a
                                href={url}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Live Demo
                            </a>
                        )}

                        {github && (
                            <a
                                href={github}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                GitHub
                            </a>
                        )}

                    </div>

                </div>
            </div>

        </article>
    );
}

export default Card;
