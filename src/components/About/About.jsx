import "/src/components/About/about.css";
import { useScramble } from "use-scramble";
import mentor from "/frontendmentor-svgrepo-com.svg";
import { motion } from "framer-motion";
import { useRef } from "react";
import { GithubIcon, LinkedinIcon, ResumeIcon } from "../icons/Icons.jsx";

function About() {
    const constraintsRef = useRef(null);
    const { ref } = useScramble({
        text: "Carlos Antonio Hernandez Robles",
        speed: 0.45,
        tick: 1,
        overflow: true,
    });
    return (
        <>
            <section id="sobre_mi">
                <div className="performance">
                    <h1 className="name" ref={ref}>
                        Carlos Antonio Hernandez Robles
                    </h1>
                    <p className="role">
                        Desarrollador Full-Stack · React · TypeScript · Python · Django
                    </p>
                    <p className="contact_details">
                        carlos_360@outlook.es | 374 107 7582 | Tequila, Jal, Mexico
                    </p>
                    <div className="social">
                        <a
                            href="https://github.com/Locoyoccim"
                            target="_blank"
                            aria-label="Perfil de GitHub de Carlos"
                        >
                            <GithubIcon />
                        </a>
                        <a
                            href="https://www.linkedin.com/in/carlos-antonio-hernandez-robles-1990021a4/"
                            target="_blank"
                            aria-label="Perfil de LinkedIn de Carlos"
                        >
                            <LinkedinIcon />
                        </a>
                        <a
                            href="/Hoja_de_Vida_Carlos.pdf"
                            target="_blank"
                            aria-label="Descargar currículum en PDF"
                        >
                            <ResumeIcon />
                        </a>
                        <a
                            href="https://www.frontendmentor.io/profile/Locoyoccim"
                            target="_blank"
                            aria-label="Perfil de Frontend Mentor de Carlos"
                        >
                            <img
                                src={mentor}
                                alt=""
                                className="frontEndMentor"
                                width="36"
                                height="36"
                            />
                        </a>
                    </div>
                </div>
                <motion.div ref={constraintsRef} className="img_performance">
                    <motion.img
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{
                            duration: 0.6,
                            ease: "easeInOut",
                        }}
                        whileHover={{ scale: 1.05 }}
                        drag
                        dragConstraints={constraintsRef}
                        className="male_computer"
                        src="/developer_male.webp"
                        width="1000"
                        height="1000"
                        alt="developer"
                    />
                </motion.div>
            </section>
            <div className="description">
                <p>
                    Soy un desarrollador con experiencia en tecnologías front-end y
                    back-end, especializado en <span className="blue_text">ReactJS</span>,
                    <span className="blue_text"> HTML5</span>,
                    <span className="blue_text"> CSS</span> y
                    <span className="blue_text"> JavaScript.</span> He desempeñado roles
                    de coordinación y atención al cliente, lo que me ha permitido
                    fortalecer habilidades clave como la solución de problemas, la gestión
                    de equipos y la comunicación efectiva.
                </p>
            </div>
        </>
    );
}

export default About;
