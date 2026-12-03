// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-projects",
          title: "projects",
          description: "Selected work in AI agents, embodied systems, and machine learning.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "Education, experience, projects, skills, and awards.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-completed-my-r-amp-amp-d-internship-with-the-pnp-mapping-amp-amp-localization-team-at-momenta",
          title: 'Completed my R&amp;amp;amp;D internship with the PnP Mapping &amp;amp;amp; Localization team at Momenta....',
          description: "",
          section: "News",},{id: "news-started-my-msc-in-signal-processing-and-machine-learning-at-nanyang-technological-university-tada",
          title: 'Started my MSc in Signal Processing and Machine Learning at Nanyang Technological University....',
          description: "",
          section: "News",},{id: "projects-nemu-computer-system",
          title: 'NEMU Computer System',
          description: "An i386 emulator and operating-system stack implemented from the ground up.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/nemu/";
            },},{id: "projects-neural-3d-display-system",
          title: 'Neural 3D Display System',
          description: "NeRF-inspired rendering and lightweight deployment for a compact digital-sandbox display.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/neural-3d-display/";
            },},{id: "projects-silenthome",
          title: 'SilentHome',
          description: "A vision-driven multimodal AI agent for accessible smart-home interaction.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/silenthome/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6A%69%61%6C%65%30%31%30@%65.%6E%74%75.%65%64%75.%73%67", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/Jack414b", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
