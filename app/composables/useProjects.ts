export const useProjects = () => {
  const projects = [
    {
      id: 1,
      title: "Just Job It",
      description: "Plateforme web collaborative de gestion d'offres d'emploi et de candidatures. Développée en équipe avec un back-end Express et un front-end Next.js/TypeScript. L'application permet aux utilisateurs de créer un compte, de postuler avec CV et lettre de motivation, et aux administrateurs de gérer les entreprises, offres et utilisateurs via un tableau de bord complet.",
      technologies: ["TypeScript", "React", "Express", "Next.js"],
      link: "/project/1",
      image: "/HeroImage.svg",
      durée: "2 semaines",
      date: "octobre 2025",
      githubLink: "https://github.com/Elcarpat/Just-Job-It",
      liveLink: ""
    },
    {
      id: 2,
      title: "Portfolio",
      description: "Site web personnel présentant mes projets et compétences. Développé avec Nuxt.js et Vue 3, utilisant Tailwind CSS pour le design.",
      technologies: ["TypeScript", "Vue", "Nuxt.js", "Tailwind"],
      link: "/project/2",
      image: "/Portfolio.png",
      durée: "5 semaines",
      date: "octobre 2025",
      githubLink: "https://github.com/Elcarpat/MyPortfolio",
      liveLink: ""
    },
    {
      id: 3,
      title: "Cyberslash",
      description: "Jeu vidéo de type rogue-like. Développé en équipe avec le framework de java LibGDX.",
      technologies: ["LibGDX, Gradle"],
      link: "/project/2",
      image: "/CyberslashLogo9923.png",
      durée: "3 semaines",
      date: "novembre 2025",
      githubLink: "https://github.com/Elcarpat/CyberSlash",
      livelink: ""
    }
  ];

  const getProjectById = (id: number) => {
    return projects.find(project => project.id === id);
  };

  return {
    projects,
    getProjectById
  };
};
