import React, { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Download,
  Briefcase,
  GraduationCap,
  Code,
  ChevronRight,
  Server,
  Database,
  Layout,
  User,
} from "lucide-react";
import Linkedin from "next-auth/providers/linkedin";
import Github from "next-auth/providers/github";

// --- DATA ---
const personalInfo = {
  name: "Med Hedi Ben Saad",
  title: "Ingénieur Informatique Full Stack & Fintech",
  email: "hedibensaad361@gmail.com",
  phone: "+216 29 060 684",
  location: "Tunis, Tunisie",
  linkedin: "https://www.linkedin.com/in/med-hedi-ben-saad-b0400623a/",
  github: "https://github.com/ballha123",
  about:
    "Ingénieur Informatique diplômé de l'ESPRIT avec une spécialisation en Fintech. Je maîtrise les écosystèmes Java (Spring Boot), .NET, Angular et React. Passionné par l'architecture logicielle, je combine une forte expertise technique avec une expérience confirmée en relation client et support technique, me permettant de concevoir des solutions robustes, innovantes et centrées sur l'utilisateur.",
};

const experiences = [
  {
    id: 1,
    role: "Conseiller Support Technique",
    company: "Teleperformance (Opération Orange Mobile)",
    date: "Janv. 2026 - Présent",
    description:
      "Diagnostic approfondi et résolution des dysfonctionnements techniques (réseau, data). Accompagnement client et maîtrise des outils de ticketing.",
  },
  {
    id: 2,
    role: "Développeur Full Stack (React / Java)",
    company: "UBOD (Startup Française)",
    date: "Sept. 2025 - Nov. 2025",
    description:
      "Développement de modules clés pour une application mobile (Web, Mobile & iOS). Conception des modules d'authentification et de profil utilisateur.",
  },
  {
    id: 3,
    role: "Ingénieur Full Stack & IA (Stage PFE)",
    company: "Astree Assurances",
    date: "Fév. 2025 - Sept. 2025",
    description:
      "Conception d'une Plateforme de Gestion Intelligente du Risque Client. Backend Spring Boot, Frontend Angular, BDD SQL et intégration d'un module d'IA (Python) pour le scoring.",
  },
  {
    id: 4,
    role: "Conseiller Clientèle / Support Technique",
    company: "Concentrix",
    date: "Janv. 2023 - Janv. 2025",
    description:
      "Assistance technique B2C de niveau 1 et 2 en parallèle de mes études d'ingénieur. Gestion stricte des KPI et résolution de problèmes complexes.",
  },
  {
    id: 5,
    role: "Développeur .NET (Freelance)",
    company: "Société EPST",
    date: "2024",
    description:
      "Conception complète d'une solution de gestion administrative. Génération de PDF dynamiques et algorithmes de calculs financiers complexes.",
  },
];

const education = [
  {
    id: 1,
    degree: "Diplôme National d'Ingénieur en Informatique",
    school: "ESPRIT, Tunis",
    date: "2020 - 2025",
    description:
      "Spécialisation Fintech, Machine Learning et Développement Full-Stack.",
  },
  {
    id: 2,
    degree: "Baccalauréat Sciences Expérimentales",
    school: "Lycée Sadiki, Tunis",
    date: "2020",
    description: "Session principale.",
  },
];

const skills = [
  {
    category: "Frontend",
    icon: <Layout className="w-6 h-6 text-blue-500" />,
    items: ["React.js", "Angular", "HTML/CSS", "Tailwind CSS"],
  },
  {
    category: "Backend",
    icon: <Server className="w-6 h-6 text-green-500" />,
    items: ["Java (Spring Boot)", ".NET (C#)", "Symfony", "Python"],
  },
  {
    category: "Data & IA",
    icon: <Database className="w-6 h-6 text-purple-500" />,
    items: ["SQL", "Machine Learning", "Pandas", "Scikit-learn"],
  },
];

// --- COMPONENTS ---

const Navbar = () => (
  <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center h-16">
        <span className="font-bold text-xl text-blue-900">MHB.</span>
        <div className="hidden md:flex space-x-8 text-sm font-medium text-gray-600">
          <a href="#about" className="hover:text-blue-600 transition-colors">
            À propos
          </a>
          <a
            href="#experience"
            className="hover:text-blue-600 transition-colors"
          >
            Expériences
          </a>
          <a href="#skills" className="hover:text-blue-600 transition-colors">
            Compétences
          </a>
          <a href="#contact" className="hover:text-blue-600 transition-colors">
            Contact
          </a>
        </div>
      </div>
    </div>
  </nav>
);

const Hero = () => (
  <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
    <div className="flex-1 space-y-6">
      <div className="inline-block px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 font-semibold text-sm tracking-wide">
        Disponible pour de nouvelles opportunités
      </div>
      <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 tracking-tight">
        Bonjour, je suis <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
          Med Hedi Ben Saad
        </span>
      </h1>
      <p className="text-xl text-gray-600 leading-relaxed max-w-2xl">
        {personalInfo.title}. Passionné par la création d'applications
        performantes et l'innovation dans le secteur financier.
      </p>
      <div className="flex flex-wrap gap-4 pt-4">
        <a
          href="#contact"
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors flex items-center gap-2 shadow-lg shadow-blue-200"
        >
          <Mail className="w-5 h-5" />
          Me contacter
        </a>
        <button className="px-6 py-3 bg-white border border-gray-200 hover:border-blue-600 hover:text-blue-600 text-gray-700 font-medium rounded-lg transition-all flex items-center gap-2 shadow-sm">
          <Download className="w-5 h-5" />
          Télécharger CV
        </button>
      </div>
    </div>
    <div className="w-64 h-64 md:w-80 md:h-80 relative">
      <div className="absolute inset-0 bg-gradient-to-tr from-blue-100 to-indigo-50 rounded-full animate-pulse"></div>
      <div className="absolute inset-4 bg-white rounded-full shadow-xl flex items-center justify-center overflow-hidden border-4 border-white">
        <User className="w-32 h-32 text-gray-300" />
      </div>
    </div>
  </section>
);

const About = () => (
  <section id="about" className="py-16 bg-gray-50">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600">
          <Code className="w-6 h-6" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900">À propos de moi</h2>
      </div>
      <p className="text-lg text-gray-600 leading-relaxed max-w-4xl">
        {personalInfo.about}
      </p>
    </div>
  </section>
);

const Experience = () => (
  <section id="experience" className="py-16">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-16">
      {/* Work Experience */}
      <div>
        <div className="flex items-center gap-4 mb-8">
          <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center text-indigo-600">
            <Briefcase className="w-6 h-6" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900">Expériences</h2>
        </div>
        <div className="space-y-8">
          {experiences.map((exp) => (
            <div
              key={exp.id}
              className="relative pl-6 border-l-2 border-gray-200 hover:border-indigo-500 transition-colors"
            >
              <div className="absolute w-3 h-3 bg-white border-2 border-indigo-500 rounded-full -left-[7px] top-1.5"></div>
              <h3 className="text-xl font-bold text-gray-900">{exp.role}</h3>
              <div className="text-indigo-600 font-medium mb-2">
                {exp.company}{" "}
                <span className="text-gray-400 text-sm ml-2">| {exp.date}</span>
              </div>
              <p className="text-gray-600">{exp.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Education */}
      <div>
        <div className="flex items-center gap-4 mb-8">
          <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-600">
            <GraduationCap className="w-6 h-6" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900">Formation</h2>
        </div>
        <div className="space-y-8">
          {education.map((edu) => (
            <div
              key={edu.id}
              className="relative pl-6 border-l-2 border-gray-200 hover:border-emerald-500 transition-colors"
            >
              <div className="absolute w-3 h-3 bg-white border-2 border-emerald-500 rounded-full -left-[7px] top-1.5"></div>
              <h3 className="text-xl font-bold text-gray-900">{edu.degree}</h3>
              <div className="text-emerald-600 font-medium mb-2">
                {edu.school}{" "}
                <span className="text-gray-400 text-sm ml-2">| {edu.date}</span>
              </div>
              <p className="text-gray-600">{edu.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const Skills = () => (
  <section id="skills" className="py-16 bg-gray-50">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Compétences Techniques
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Un aperçu des technologies que j'utilise au quotidien pour construire
          des solutions modernes et scalables.
        </p>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {skills.map((skillGroup, idx) => (
          <div
            key={idx}
            className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-gray-50 rounded-lg">{skillGroup.icon}</div>
              <h3 className="text-xl font-bold text-gray-900">
                {skillGroup.category}
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {skillGroup.items.map((item, i) => (
                <span
                  key={i}
                  className="px-3 py-1.5 bg-gray-50 text-gray-700 rounded-md text-sm font-medium border border-gray-100"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Contact = () => (
  <section id="contact" className="py-20 bg-white">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 className="text-3xl font-bold text-gray-900 mb-8">
        Travaillons ensemble
      </h2>
      <p className="text-lg text-gray-600 mb-10">
        Je suis actuellement à l'écoute de nouvelles opportunités. N'hésitez pas
        à me contacter pour discuter de vos projets.
      </p>

      <div className="flex flex-col md:flex-row justify-center items-center gap-6">
        <a
          href={`mailto:${personalInfo.email}`}
          className="flex items-center gap-3 px-6 py-4 bg-gray-50 hover:bg-blue-50 rounded-xl transition-colors w-full md:w-auto"
        >
          <Mail className="text-blue-600 w-6 h-6" />
          <span className="text-gray-800 font-medium">
            {personalInfo.email}
          </span>
        </a>
        <a
          href={`tel:${personalInfo.phone}`}
          className="flex items-center gap-3 px-6 py-4 bg-gray-50 hover:bg-blue-50 rounded-xl transition-colors w-full md:w-auto"
        >
          <Phone className="text-blue-600 w-6 h-6" />
          <span className="text-gray-800 font-medium">
            {personalInfo.phone}
          </span>
        </a>
      </div>

      <div className="mt-12 pt-8 border-t border-gray-100 flex justify-center gap-6">
        <a
          href={personalInfo.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-blue-600 transition-colors"
        ></a>
        <a
          href={personalInfo.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-gray-900 transition-colors"
        ></a>
      </div>
    </div>
  </section>
);

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-blue-100 selection:text-blue-900">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <footer className="py-6 text-center text-gray-500 text-sm bg-gray-50">
        <p>
          © {new Date().getFullYear()} {personalInfo.name}. Tous droits
          réservés.
        </p>
      </footer>
    </div>
  );
}
