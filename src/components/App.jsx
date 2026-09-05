import About from "/src/components/About/About.jsx";
import "./App.css";
import Navbar from "/src/components/navbar/Navbar.jsx";
import ProjectArticle from "./ProjectArticle/ProjectArticle.jsx";
import Experience from "/src/components/experience/Experience.jsx";
import Footer from "/src/components/footer/Footer.jsx";
import QuizApp from "/QuizApp.webp";
import html from "/Skills/html-5.png";
import GymApp from "/GymApp.webp";
import Users from "/Users.webp";
import css from "/Skills/css-3.png";
import JS from "/Skills/js.png";
import reactImg from "/Skills/react-2.svg";
import Django from "/Skills/django.svg";
import sql from "/Skills/postgresql.svg";
import python from "/Skills/python-5.svg";
import ts from "/Skills/typescript-2.svg";
import Angular from "/Skills/angular-icon.svg";
import docker from "/Skills/docker-4.svg";
import WebSocketImg from "/Skills/websocket.svg";
import StarAnimation from "/src/components/starAnimation/StarAnimation.jsx";
import Aos from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import ImgSkill from "./imgSkill/ImgSkill.jsx";

function App() {
    useEffect(() => {
        Aos.init();
    }, []);
    return (
        <div className="initial">
            <StarAnimation />
            <div className="main_container">
                <Navbar />
                <main className="hero">
                    <About />
                    <div className="sub_container">
                        <section className="content_section" aria-labelledby="proyectos">
                            <h2 id="proyectos" className="sub_tittles">
                                PROYECTOS
                            </h2>
                            <ProjectArticle
                                projectName="GymApp"
                                imgProject={GymApp}
                                githubLink={"https://github.com/Locoyoccim/gym_frontend"}
                                webLink={"https://gymapp.up.railway.app/"}
                                skills={[
                                    { img: Django, name: "Django" },
                                    { img: python, name: "Python" },
                                    { img: ts, name: "TypeScript" },
                                    { img: reactImg, name: "React" },
                                ]}
                                description={
                                    "Aplicación para registrar entrenamientos y consultarlos completos o por sesión individual, con autenticación JWT. Frontend en React y TypeScript, backend en Python y Django. Pensada para móvil: se recomienda probarla desde un teléfono."
                                }
                            />
                            <ProjectArticle
                                projectName="QuizForm"
                                imgProject={QuizApp}
                                githubLink={"https://github.com/Locoyoccim/QuizForm_FE"}
                                webLink={"https://quizformfe-production.up.railway.app/"}
                                skills={[
                                    { img: Django, name: "Django" },
                                    { img: python, name: "Python" },
                                    { img: sql, name: "PostgreSQL" },
                                    { img: reactImg, name: "React" },
                                ]}
                                direction={"reverse"}
                                description={
                                    "Gestor de formularios con backend y base de datos propios. Los usuarios responden formularios y consultan sus respuestas; los administradores crean, editan y administran formularios, respuestas y usuarios."
                                }
                            />
                            <ProjectArticle
                                projectName="Gestión de Usuarios"
                                imgProject={Users}
                                githubLink={
                                    "https://github.com/Locoyoccim/FE_Transition_Task4"
                                }
                                webLink={
                                    "https://fetransitiontask4-production.up.railway.app/"
                                }
                                skills={[
                                    { img: python, name: "Python" },
                                    { img: Django, name: "Django" },
                                    { img: sql, name: "PostgreSQL" },
                                    { img: reactImg, name: "React" },
                                ]}
                                description={
                                    "Aplicación para administrar usuarios y roles dentro de una empresa: consulta y actualiza el estado de cada usuario (activo o no activo). Backend en Django y Python con base de datos propia. Demo: entra solo con el correo elena.cruz@example.com, no pide contraseña."
                                }
                            />
                        </section>

                        <section className="content_section" aria-labelledby="tecnologias">
                            <h2 id="tecnologias" className="sub_tittles">
                                TECNOLOGÍAS
                            </h2>
                            <div className="skills_list">
                                <ImgSkill img={reactImg} nameSkill="React" />
                                <ImgSkill img={css} nameSkill="CSS" />
                                <ImgSkill img={html} nameSkill="HTML" />
                                <ImgSkill img={JS} nameSkill="JavaScript" />
                                <ImgSkill img={python} nameSkill="Python" />
                                <ImgSkill img={Django} nameSkill="Django" />
                                <ImgSkill img={ts} nameSkill="TypeScript" />
                                <ImgSkill img={sql} nameSkill="SQL" />
                            </div>
                            <h2 className="sub_tittles">ME GUSTARÍA APRENDER</h2>
                            <div className="To_learn">
                                <ImgSkill img={Angular} nameSkill="Angular" />
                                <ImgSkill img={docker} nameSkill="Docker" />
                                <ImgSkill img={WebSocketImg} nameSkill="WebSocket" />
                            </div>
                        </section>

                        <section className="content_section" aria-labelledby="experiencia">
                            <h2 id="experiencia" className="sub_tittles">
                                EXPERIENCIA
                            </h2>
                            <div className="experience_container">
                                <Experience job="COORDINADOR DE BANQUETES Y RESTAURANTE – HACIENDA EL CENTENARIO">
                                    Responsable de garantizar el éxito de los eventos según
                                    las solicitudes de los clientes, coordinando y
                                    supervisando equipos de entre 1 y 20 meseros, manteniendo
                                    una comunicación efectiva y constante con todas las áreas
                                    involucradas. Durante este periodo, también asumí
                                    funciones como coordinador de restaurante en Antigua
                                    Casona, Villa Tequila y la cafetería del centro cultural.
                                </Experience>
                                <Experience job="RECEPCIONISTA – HOTEL SOLAR DE LAS ÁNIMAS">
                                    Encargado de realizar procesos de check-in y check-out
                                    utilizando el sistema OPERA Full Service, así como de
                                    gestionar reservaciones. Brindé apoyo a distintas áreas
                                    del hotel, incluyendo el departamento de grupos. También
                                    desempeñé funciones de gerente auditor nocturno cubriendo
                                    vacaciones y días de descanso del titular.
                                </Experience>
                            </div>
                        </section>
                    </div>
                </main>
            </div>
            <Footer />
        </div>
    );
}

export default App;
