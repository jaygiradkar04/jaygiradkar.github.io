import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen
const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Greeting Section
const greeting = {
  username: "Saad Pasta",
  title: "Hi there, I'm Jay",
  subTitle: emoji(
    "Passionate Analyst 📈 with 2 years of work experience at Cognizant, backed by a Professional Master's in Business Analytics."  ),
  resumeLink:
    "https://drive.google.com/file/d/1ofFdKF_mqscH8WvXkSObnVvC9kK7Ldlu/view?usp=sharing",
  displayGreeting: true
};

// Social Media Links
const socialMediaLinks = {
  github: "https://github.com/saadpasta",
  linkedin: "https://www.linkedin.com/in/saadpasta/",
  gmail: "saadpasta70@gmail.com",
  display: true
};

// Skills Section
const skillsSection = {
  title: "Skills",
  subTitle: "A passionate developer exploring various tech stacks.",
  skills: [
    emoji(
      "⚡ Develop highly interactive Frontend/UI for web and mobile applications"
    ),
    emoji("⚡ Build Progressive Web Applications (PWAs)"),
    emoji(
      "⚡ Integration of third-party services such as Firebase/AWS/Digital Ocean"
    )
  ],
  softwareSkills: [
    {
      skillName: "HTML/CSS",
      fontAwesomeClassname: "fab fa-html5"
    },
    {
      skillName: "JavaScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "React.js",
      fontAwesomeClassname: "fab fa-react"
    },
    {
      skillName: "Node.js",
      fontAwesomeClassname: "fab fa-node"
    },
    {
      skillName: "SQL",
      fontAwesomeClassname: "fas fa-database"
    }
  ],
  display: true
};

// Education Section
const educationInfo = {
  display: true,
  schools: [
    {
      schoolName: "Harvard University",
      subHeader: "Master of Science in Computer Science",
      duration: "Sep 2017 - Apr 2019",
      desc: "Participated in research and published 3 papers."
    },
    {
      schoolName: "Stanford University",
      subHeader: "Bachelor of Science in Computer Science",
      duration: "Sep 2013 - Apr 2017",
      desc: "Ranked top 10% in the program. Took courses in Software Engineering, Web Security, Operating Systems, etc."
    }
  ]
};

// Work Experience Section
const workExperiences = {
  display: true,
  experience: [
    {
      role: "Software Engineer",
      company: "Facebook",
      date: "Jun 2018 – Present",
      desc: "Contributing to development and maintenance of Facebook applications."
    },
    {
      role: "Frontend Developer",
      company: "Quora",
      date: "May 2017 – May 2018",
      desc: "Worked on frontend development for Quora's platform."
    },
    {
      role: "Software Engineer Intern",
      company: "Airbnb",
      date: "Jan 2015 – Sep 2015",
      desc: "Internship focused on software development tasks."
    }
  ]
};

// Achievement Section
const achievementSection = {
  title: emoji("Achievements & Certifications 🏆"),
  subtitle: "Recognitions and certifications earned throughout my journey.",
  achievementsCards: [
    {
      title: "Google Code-In Finalist",
      subtitle: "Selected as a finalist from 4000 students across 77 countries.",
      imageAlt: "Google Code-In Logo",
      footerLink: [
        { name: "Certification", url: "https://drive.google.com/file/d/0B7kazrtMwm5dYkVvNjdNWjNybWJrbndFSHpNY2NFV1p4YmU0/view?usp=sharing" },
        { name: "Award Letter", url: "https://drive.google.com/file/d/0B7kazrtMwm5dekxBTW5hQkg2WXUyR3QzQmR0VERiLXlGRVdF/view?usp=sharing" },
        { name: "Google Code-in Blog", url: "https://opensource.googleblog.com/2019/01/google-code-in-2018-winners.html" }
      ]
    }
  ],
  display: true
};

// Blogs Section
const blogSection = {
  title: "Blogs",
  subtitle: "Sharing insights and experiences through writing.",
  blogs: [
    {
      url: "https://blog.usejournal.com/create-a-google-assistant-action-and-win-a-google-t-shirt-and-cloud-credits-4a8d86d76eae",
      title: "Win a Google Assistant T-shirt and $200 in Google Cloud Credits",
      description: "Guide on creating a Google Assistant Action."
    }
  ],
  display: true
};

// Contact Section
const contactInfo = {
  title: emoji("Contact Me 📧"),
  subtitle: "Let's connect and discuss your next project.",
  number: "+92-0000000000",
  email_address: "saadpasta70@gmail.com"
};

// Twitter Section
const twitterDetails = {
  userName: "saadpasta",
  display: true
};

const isHireable = false;

export {
  splashScreen,
  greeting,
  socialMediaLinks,
  skillsSection,
  educationInfo,
  workExperiences,
  achievementSection,
  blogSection,
  contactInfo,
  twitterDetails,
  isHireable
};
