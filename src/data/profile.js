/**
 * Central portfolio configuration & graceful GitHub API fallback data.
 * Edit this file to customize your bio, email, social links, featured repos,
 * and optional descriptions for repositories that don't have one on GitHub.
 */

export const profileConfig = {
  githubUsername: 'Kitikon15',
  displayName: 'Kitikon',
  fullName: 'Kitikon Thettham (Jun)',
  role: 'Software Engineer & Full-Stack Developer',
  greeting: "Hi, I'm",
  bioOverride:
    'Building full-stack web applications, REST APIs, automated testing suites, and Web3 prototypes. Passionate about clean architecture, CI/CD, and shipping practical software.',
  aboutParagraphs: [
    "I'm Kitikon Thettham (Jun), a developer focused on building reliable web applications from frontend interfaces to backend APIs and deployment pipelines.",
    'My repositories span JavaScript, HTML/CSS, Laravel (Blade/PHP), Python, Java, and Solidity smart contracts — covering full-stack CRUD systems, Selenium QA automation, Dockerized setups, and decentralized apps.',
  ],
  location: 'Thailand',
  email: 'contact@kitikon.dev',
  availability: 'Open to collaborations & opportunities',
  socialLinks: {
    github: 'https://github.com/Kitikon15',
    linkedin: '',
    twitter: '',
    website: '',
  },
  // Featured repositories appear first with a subtle Featured badge.
  featuredRepos: [
    'ZENTRA-SPORT',
    'GradePage-Score',
    'Car-Garage-Repair-Service-System',
    'Blockchain-Rental-System-DApp',
    'School-Repair-Request-System',
    '674259003_7153403_Final_News',
    'Management-Product',
    'Quick-Maintenance-Tracker',
    'simple-cicd',
  ],
  // Optional repo description overrides (used when a GitHub repo has no description).
  repoDescriptions: {
    'ZENTRA-SPORT': 'Modern sports storefront & web experience crafted with responsive CSS layouts.',
    'GradePage-Score': 'JavaScript score and grade tracking interface built for quick evaluation.',
    'simple-cicd': 'Automated CI/CD pipeline deploying a static web app via GitHub Actions to GitHub Pages.',
    '674259003_7153403_Final_News': 'Final news web application built with JavaScript and deployed live on Vercel.',
    'Management-Product': 'Product inventory and management web application deployed on Vercel.',
    'Product-Management': 'Full-featured product management frontend for organizing and tracking catalog items.',
    'Product-Management-App0': 'Streamlined product management interface with modern JavaScript workflows.',
    'Car-Garage-Repair-Service-System': 'Web-based repair service and job management system for automotive garages.',
    'School-Repair-Request-System': 'Maintenance request tracking portal tailored for school facilities.',
    'Quick-Maintenance-Tracker': 'Python-based tracker for logging and monitoring quick maintenance tasks.',
    'Blockchain-Rental-System-DApp': 'Decentralized rental system application connecting a web frontend with smart contracts.',
    'Blockchain-Frontend': 'Web3 frontend interface designed for interacting with blockchain contracts.',
    'Selenium-uv-Python': 'End-to-end browser test automation project powered by Selenium, Python, and uv.',
    'DockerPHP-nginx': 'Containerized PHP web stack orchestrated with Docker and Nginx.',
    'Express-Sequelize-Lab': 'Backend API lab built with Express.js and Sequelize ORM.',
    'Express-API-Lab': 'RESTful API exploration built using Node.js and Express.',
    'BlockChain': 'Solidity smart contract experiments and blockchain fundamentals.',
    'Blockchain_ETH': 'Ethereum smart contract development written in Solidity.',
    'Food-Recipe-API': 'Web interface consuming a food recipe API for browsing dishes.',
  },
  // Language color badges (GitHub-inspired palette harmonized with Slate/Indigo/Cyan)
  languageColors: {
    JavaScript: '#facc15',
    TypeScript: '#38bdf8',
    HTML: '#fb7185',
    CSS: '#60a5fa',
    Python: '#34d399',
    Java: '#fb923c',
    PHP: '#a78bfa',
    Blade: '#f43f5e',
    Solidity: '#818cf8',
    Shell: '#22d3ee',
    Vue: '#4ade80',
    Default: '#94a3b8',
  },
  // Automatically groups repository languages into clean skill categories.
  skillCategories: [
    {
      id: 'frontend',
      title: 'Frontend & UI',
      description: 'Responsive interfaces, modern layouts, and interactive client-side apps.',
      languages: ['JavaScript', 'TypeScript', 'HTML', 'CSS', 'Vue'],
    },
    {
      id: 'backend',
      title: 'Backend & Frameworks',
      description: 'Server-side web applications, templating, and RESTful API design.',
      languages: ['PHP', 'Blade', 'Node.js', 'SQL'],
    },
    {
      id: 'automation',
      title: 'Automation & Core Languages',
      description: 'Scripting, OOP software design, algorithms, and QA automation.',
      languages: ['Python', 'Java', 'Shell'],
    },
    {
      id: 'web3',
      title: 'Web3 & Smart Contracts',
      description: 'Decentralized app interfaces and Ethereum contract development.',
      languages: ['Solidity'],
    },
  ],
  // Extra tools highlighted alongside auto-derived GitHub languages
  additionalTools: ['React', 'Tailwind CSS', 'Express.js', 'Laravel', 'Selenium', 'Docker', 'Nginx', 'GitHub Actions', 'Vercel'],
};

export const fallbackProfile = {
  login: 'Kitikon15',
  name: 'Kitikon ',
  bio: 'Kitikon Thettham  ( Jun )',
  avatar_url: 'https://avatars.githubusercontent.com/u/173124216?v=4',
  html_url: 'https://github.com/Kitikon15',
  location: null,
  blog: '',
  public_repos: 60,
  followers: 4,
  following: 5,
  created_at: '2024-06-18T03:39:04Z',
  updated_at: '2026-12-17T06:53:47Z',
};

export const fallbackRepos = [
    {
        "id":  1498727111,
        "name":  "ZENTRA-SPORT",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/ZENTRA-SPORT",
        "homepage":  null,
        "language":  "CSS",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2026-12-16T05:01:27Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1495848497,
        "name":  "GradePage-Score",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/GradePage-Score",
        "homepage":  null,
        "language":  "JavaScript",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2026-12-14T05:16:31Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1487951801,
        "name":  "simple-cicd",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/simple-cicd",
        "homepage":  null,
        "language":  "HTML",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2026-12-08T04:49:23Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1425282990,
        "name":  "674259003_7153403_Final_News",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/674259003_7153403_Final_News",
        "homepage":  "https://674259003-7153403-final-news.vercel.app",
        "language":  "JavaScript",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2026-10-19T09:47:41Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1425148908,
        "name":  "Management-Product",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/Management-Product",
        "homepage":  "https://management-product-five.vercel.app",
        "language":  "JavaScript",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2026-10-19T05:38:52Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1424294693,
        "name":  "Product-Management",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/Product-Management",
        "homepage":  "https://product-management-xi-plum.vercel.app",
        "language":  "JavaScript",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2026-10-18T12:02:32Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1409913984,
        "name":  "Product-Management-App0",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/Product-Management-App0",
        "homepage":  "https://product-management-app0.vercel.app",
        "language":  "JavaScript",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2026-10-18T09:22:48Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1405044481,
        "name":  "Car-Garage-Repair-Service-System",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/Car-Garage-Repair-Service-System",
        "homepage":  "https://car-garage-service.vercel.app",
        "language":  "JavaScript",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2026-10-14T03:43:30Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1391555162,
        "name":  "School-Repair-Request-System",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/School-Repair-Request-System",
        "homepage":  "https://school-repair-request-system.vercel.app",
        "language":  "HTML",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2026-10-14T02:17:45Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1370784223,
        "name":  "Quick-Maintenance-Tracker",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/Quick-Maintenance-Tracker",
        "homepage":  null,
        "language":  "Python",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2026-10-11T11:01:07Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1390145069,
        "name":  "Blockchain-Rental-System-DApp",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/Blockchain-Rental-System-DApp",
        "homepage":  "https://blockchain-rental-system-d-app.vercel.app",
        "language":  "JavaScript",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2026-10-05T02:14:41Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1388786212,
        "name":  "Blockchain-Frontend",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/Blockchain-Frontend",
        "homepage":  "https://blockchain-frontend-1tti.vercel.app",
        "language":  "JavaScript",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2026-09-26T07:40:28Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1386711124,
        "name":  "my-port",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/my-port",
        "homepage":  null,
        "language":  null,
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2026-09-25T03:54:06Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1384679694,
        "name":  "Selenium-uv-Python",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/Selenium-uv-Python",
        "homepage":  null,
        "language":  "Python",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2026-09-25T02:16:44Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1374038590,
        "name":  "Product-Management-App",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/Product-Management-App",
        "homepage":  "https://product-management-app-gules-theta.vercel.app",
        "language":  "JavaScript",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2026-09-24T06:52:05Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1347118469,
        "name":  "Frontend-Product",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/Frontend-Product",
        "homepage":  "https://frontend-product-zeta.vercel.app",
        "language":  "JavaScript",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2026-09-19T06:02:31Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1367185511,
        "name":  "BackEnd-Product",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/BackEnd-Product",
        "homepage":  null,
        "language":  "JavaScript",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2026-09-19T06:02:24Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1365346638,
        "name":  "DockerPHP-nginx",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/DockerPHP-nginx",
        "homepage":  null,
        "language":  "HTML",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2026-09-18T04:53:41Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1373917672,
        "name":  "selenium-java-junit",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/selenium-java-junit",
        "homepage":  null,
        "language":  null,
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2026-09-17T05:02:33Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1373877241,
        "name":  "MyfristProject",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/MyfristProject",
        "homepage":  null,
        "language":  "HTML",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2026-09-17T03:32:47Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1360880257,
        "name":  "Mini-Project-OOAD-OOP",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/Mini-Project-OOAD-OOP",
        "homepage":  null,
        "language":  "HTML",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2026-09-12T10:54:54Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1362207812,
        "name":  "VotingStu-main-WorkShop",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/VotingStu-main-WorkShop",
        "homepage":  null,
        "language":  "HTML",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2026-09-09T04:55:28Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1301221594,
        "name":  "BlockChain",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/BlockChain",
        "homepage":  null,
        "language":  "Solidity",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2026-09-09T04:41:10Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1337884392,
        "name":  "Python-OOP-Week10-1",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/Python-OOP-Week10-1",
        "homepage":  null,
        "language":  "HTML",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2026-09-06T03:24:03Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1329737175,
        "name":  "Food-Recipe-API",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/Food-Recipe-API",
        "homepage":  null,
        "language":  "HTML",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2026-08-10T11:16:45Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1310529640,
        "name":  "Selenium-BMI-Katalon",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/Selenium-BMI-Katalon",
        "homepage":  null,
        "language":  "Python",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2026-07-26T03:35:52Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1299964179,
        "name":  "FOOD-RECIPE",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/FOOD-RECIPE",
        "homepage":  null,
        "language":  "Python",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2026-07-21T01:36:29Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1304527462,
        "name":  "Express-Sequelize-Lab",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/Express-Sequelize-Lab",
        "homepage":  null,
        "language":  "JavaScript",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2026-07-18T02:48:21Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1302323727,
        "name":  "Selenium-Python",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/Selenium-Python",
        "homepage":  null,
        "language":  "Python",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2026-07-17T03:13:26Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1296343649,
        "name":  "Selenium-Bmicalculator",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/Selenium-Bmicalculator",
        "homepage":  null,
        "language":  "Java",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2026-07-16T04:04:04Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1301448711,
        "name":  "Express-API-Lab",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/Express-API-Lab",
        "homepage":  null,
        "language":  "JavaScript",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2026-07-15T10:05:17Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1295085271,
        "name":  "-NFTETH",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/-NFTETH",
        "homepage":  null,
        "language":  null,
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2026-07-09T11:36:52Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1295050960,
        "name":  "Blockchain_ETH",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/Blockchain_ETH",
        "homepage":  null,
        "language":  "Solidity",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2026-07-09T10:26:37Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1287054014,
        "name":  "Selenium-main",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/Selenium-main",
        "homepage":  null,
        "language":  "Java",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2026-07-09T04:36:11Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1287237821,
        "name":  "Selenium_junit",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/Selenium_junit",
        "homepage":  null,
        "language":  "HTML",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2026-07-08T13:34:01Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1292989325,
        "name":  "Blockchain_bc",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/Blockchain_bc",
        "homepage":  null,
        "language":  "Solidity",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2026-07-08T04:54:38Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1292993329,
        "name":  "NFT003",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/NFT003",
        "homepage":  null,
        "language":  null,
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2026-07-08T03:57:59Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1291649343,
        "name":  "Python-OOP",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/Python-OOP",
        "homepage":  null,
        "language":  "Python",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2026-07-07T03:50:31Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1287771214,
        "name":  "Python-OOP-SDLC",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/Python-OOP-SDLC",
        "homepage":  null,
        "language":  "Python",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2026-07-03T01:58:52Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1280043643,
        "name":  "Back-End",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/Back-End",
        "homepage":  null,
        "language":  "JavaScript",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2026-06-25T10:01:24Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1278739441,
        "name":  "NFTJ",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/NFTJ",
        "homepage":  null,
        "language":  null,
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2026-06-24T04:17:25Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1117970094,
        "name":  "HTML-Tutorial",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/HTML-Tutorial",
        "homepage":  null,
        "language":  "HTML",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2026-03-25T05:17:45Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1143351982,
        "name":  "Portfolio-Jun",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/Portfolio-Jun",
        "homepage":  null,
        "language":  "CSS",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2026-01-27T13:40:22Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1121481167,
        "name":  "Marathon",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/Marathon",
        "homepage":  null,
        "language":  "PHP",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2025-12-23T04:29:13Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1120364352,
        "name":  "Dev-Club",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/Dev-Club",
        "homepage":  null,
        "language":  "PHP",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2025-12-21T04:03:02Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1117244498,
        "name":  "DevClud",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/DevClud",
        "homepage":  null,
        "language":  "PHP",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2025-12-16T03:53:42Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1065813046,
        "name":  "Group-Pro",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/Group-Pro",
        "homepage":  null,
        "language":  "Blade",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2025-11-03T04:41:47Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1065622889,
        "name":  "Laravel-003",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/Laravel-003",
        "homepage":  null,
        "language":  "Blade",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2025-11-03T04:36:31Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1057028070,
        "name":  "Software",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/Software",
        "homepage":  null,
        "language":  "Blade",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2025-09-29T06:31:28Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1061727144,
        "name":  "KitikonRepro",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/KitikonRepro",
        "homepage":  null,
        "language":  "Blade",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2025-09-22T10:06:45Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1060997916,
        "name":  "ReproJ",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/ReproJ",
        "homepage":  null,
        "language":  "Blade",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2025-09-21T03:17:03Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1056566528,
        "name":  "PrLa",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/PrLa",
        "homepage":  null,
        "language":  "Blade",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2025-09-14T11:16:46Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1054724918,
        "name":  "Laravel-SE",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/Laravel-SE",
        "homepage":  null,
        "language":  "Blade",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2025-09-11T09:13:30Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1052563550,
        "name":  "LaravelPR",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/LaravelPR",
        "homepage":  null,
        "language":  "Blade",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2025-09-08T08:37:03Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1048316522,
        "name":  "Laravel-php-june",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/Laravel-php-june",
        "homepage":  null,
        "language":  "Blade",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2025-09-01T09:04:58Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  1044101566,
        "name":  "Laravel-project67",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/Laravel-project67",
        "homepage":  null,
        "language":  "Blade",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2025-08-25T09:38:30Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  952401657,
        "name":  "portfolio",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/portfolio",
        "homepage":  null,
        "language":  "HTML",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2025-03-21T08:56:28Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  945807864,
        "name":  "Basic-Intermediate",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/Basic-Intermediate",
        "homepage":  null,
        "language":  "Java",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2025-03-10T06:56:55Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  819719468,
        "name":  "algo",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/algo",
        "homepage":  null,
        "language":  "Java",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2024-10-11T14:49:28Z",
        "topics":  [

                   ],
        "fork":  false
    },
    {
        "id":  821191080,
        "name":  "algorithm",
        "description":  null,
        "html_url":  "https://github.com/Kitikon15/algorithm",
        "homepage":  null,
        "language":  "Java",
        "stargazers_count":  0,
        "forks_count":  0,
        "updated_at":  "2024-06-28T02:51:31Z",
        "topics":  [

                   ],
        "fork":  false
    }
];

