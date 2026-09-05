import GymApp from "/GymApp.webp";
import QuizApp from "/QuizApp.webp";
import Users from "/Users.webp";

// `status` is the panel's single source of truth for liveness. The Lit-Means-Live
// rule means a green lamp is a claim, so it may only be set to "live" when the
// deployment actually answers. Verified 2026-09-04: all three Railway hosts return
// 404 from the edge router, so all three are "offline" until redeployed.
export const PROJECTS = [
  {
    code: "PRY-01",
    projectName: "GymApp",
    imgProject: GymApp,
    status: "offline",
    githubLink: "https://github.com/Locoyoccim/gym_frontend",
    webLink: "https://gymapp.up.railway.app/",
    skills: ["React", "TypeScript", "Django", "Python"],
    description:
      "Aplicación para registrar entrenamientos y consultarlos completos o por sesión individual, con autenticación JWT. Frontend en React y TypeScript, backend en Python y Django. Pensada para móvil: se recomienda probarla desde un teléfono.",
  },
  {
    code: "PRY-02",
    projectName: "QuizForm",
    imgProject: QuizApp,
    status: "offline",
    direction: "reverse",
    githubLink: "https://github.com/Locoyoccim/QuizForm_FE",
    webLink: "https://quizformfe-production.up.railway.app/",
    skills: ["React", "Django", "Python", "PostgreSQL"],
    description:
      "Gestor de formularios con backend y base de datos propios. Los usuarios responden formularios y consultan sus respuestas; los administradores crean, editan y administran formularios, respuestas y usuarios.",
  },
  {
    code: "PRY-03",
    projectName: "Gestión de Usuarios",
    imgProject: Users,
    status: "offline",
    githubLink: "https://github.com/Locoyoccim/FE_Transition_Task4",
    webLink: "https://fetransitiontask4-production.up.railway.app/",
    skills: ["React", "Django", "Python", "PostgreSQL"],
    description:
      "Aplicación para administrar usuarios y roles dentro de una empresa: consulta y actualiza el estado de cada usuario (activo o no activo). Backend en Django y Python con base de datos propia. Demo: entra solo con el correo elena.cruz@example.com, no pide contraseña.",
  },
];

export const LIVE_COUNT = PROJECTS.filter((p) => p.status === "live").length;
