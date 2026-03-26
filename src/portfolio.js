/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Yashwant Patel",
  title: "Hi all, I'm Yashwant Patel",
  subTitle: emoji(
    "A passionate AI and Machine Learning Engineer 🚀 exploring the depths of Data Science, Deep Learning, and Predictive Analytics with Python and modern ML frameworks."
  ),
  resumeLink:
    "https://drive.google.com/file/d/1mUOEd4hRVHSH-EJE5CAnI5nz12oGQt1Z/view?usp=sharing", // Set to empty to hide the button
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/Yashwant9935",
  linkedin: "https://www.linkedin.com/in/yashwant-patel-99sky",
  gmail: "yashwantpatel993540@gmail.com",
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle: "PASSIONATE AI/ML ENGINEER WHO WANTS TO SOLVE COMPLEX REAL-WORLD PROBLEMS",
  skills: [
    emoji(
      "⚡ Building, training, and deploying machine learning models for predictive analysis"
    ),
    emoji("⚡ Exploring deep learning concepts like Neural Networks, NLP, and Computer Vision"),
    emoji(
      "⚡ Working with data processing, feature engineering, and cloud AI services"
    )
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {
      skillName: "Python",
      fontAwesomeClassname: "fab fa-python"
    },
    {
      skillName: "R Programming",
      fontAwesomeClassname: "fab fa-r-project"
    },
    {
      skillName: "Machine Learning",
      fontAwesomeClassname: "fas fa-brain"
    },
    {
      skillName: "Deep Learning",
      fontAwesomeClassname: "fas fa-network-wired"
    },
    {
      skillName: "Data Analytics",
      fontAwesomeClassname: "fas fa-chart-line"
    },
    {
      skillName: "Kaggle",
      fontAwesomeClassname: "fab fa-kaggle"
    },
    {
      skillName: "SQL",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "AWS",
      fontAwesomeClassname: "fab fa-aws"
    },
    {
      skillName: "Linux",
      fontAwesomeClassname: "fab fa-linux"
    },
    {
      skillName: "Docker",
      fontAwesomeClassname: "fab fa-docker"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "Lovely Professional University",
      logo: require("./assets/images/lovely.png"),
      subHeader: "Bachelor of Science in Computer Science",
      duration: "August 2023 - May 2027",
      desc: "Currently pursuing a degree with a strong passion for Artificial Intelligence and Machine Learning. Taking core computer science courses including Data Structures, Algorithms, and DBMS.",
      descBullets: ["Actively building practical AI/ML projects", "Exploring Deep Learning and Neural Networks"]
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Machine Learning & AI", //Insert stack or technology you have experience in
      progressPercentage: "85%" //Insert relative proficiency in percentage
    },
    {
      Stack: "Data Science & Analytics",
      progressPercentage: "75%"
    },
    {
      Stack: "Core Programming",
      progressPercentage: "80%"
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "Machine Learning Trainee",
      company: "Lovely Professional University",
      companylogo: require("./assets/images/lovely.png"),
      date: "June 2025 – July 2025",
      desc: "Completed the skill development course named 'Machine Learning Made Easy: From Basics to AI Applications' organized by the Centre for Professional Enhancement.",
      descBullets: [
        "Trained on fundamentals of Machine Learning and practical AI Applications",
        "Engaged in hands-on exercises focusing on real-world AI implementations"
      ]
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: false // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Machine Learning Projects",
  subtitle: "SOME SELECTED AI/ML PROJECTS I HAVE BUILT",
  projects: [
    {
      image: require("./assets/images/movie_rec.jpg"),
      projectName: "Movie Recommendation System",
      projectDesc: "A robust Machine Learning recommendation engine built with Python that smartly suggests films based on underlying content features and genre similarities.",
      footerLink: [
        {
          name: "View on GitHub",
          url: "https://github.com/Yashwant9935/Movie-Recommendntn"
        }
      ]
    },
    {
      image: require("./assets/images/helix_logo.jpg"),
      projectName: "Helix",
      projectDesc: "Built an end-to-end AI-powered diagnostics system for medical image analysis including ECG, X-ray, and MRI with genome sequence prediction.",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://helixai.vercel.app/"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆 "),
  subtitle:
    "Achievements, Certifications, and Some Cool Stuff that I have done !",

  achievementsCards: [
    {
      title: "Infosys",
      subtitle: "Build Generative AI Applications and Solutions Using No-Code Tools",
      image: require("./assets/images/infosys_new.webp"),
      imageAlt: "Infosys Logo",
      footerLink: [
        {
          name: "Certification",
          url: "https://drive.google.com/file/d/1mXe-pKksKYXigDAHTkxls161aaTCz31G/view?usp=sharing"
        }
      ]
    },
    {
      title: "NPTEL",
      subtitle:
        "Privacy and Security in Online Social Media.",
      image: require("./assets/images/nptel_logo.png"),
      imageAlt: "NPTEL Logo",
      footerLink: [
        {
          name: "Certificate",
          url: "https://drive.google.com/file/d/16auiNiKgzTHdMohNvsnU8IfISMKCX-jn/view?usp=sharing"
        }
      ]
    },

    {
      title: "Google",
      subtitle: "The Bits and Bytes of Computer Networking.",
      image: require("./assets/images/google_cert.png"),
      imageAlt: "Google Logo",
      footerLink: [
        {
          name: "Certification",
          url: "https://drive.google.com/file/d/1CSCWUzV2TyaZaYqVN3i8GmcvwI57m456/view?usp=sharing"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle:
    "With Love for Developing cool stuff, I love to write and teach others what I have learnt.",
  displayMediumBlogs: "true", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [
    {
      url: "https://blog.usejournal.com/create-a-google-assistant-action-and-win-a-google-t-shirt-and-cloud-credits-4a8d86d76eae",
      title: "Win a Google Assistant Tshirt and $200 in Google Cloud Credits",
      description:
        "Do you want to win $200 and Google Assistant Tshirt by creating a Google Assistant Action in less then 30 min?"
    },
    {
      url: "https://medium.com/@yashwantpatel/why-react-is-the-best-5a97563f423e",
      title: "Why REACT is The Best?",
      description:
        "React is a JavaScript library for building User Interface. It is maintained by Facebook and a community of individual developers and companies."
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE TO SHARE MY LIMITED KNOWLEDGE AND GET A SPEAKER BADGE 😅"
  ),

  talks: [
    {
      title: "Build Actions For Google Assistant",
      subtitle: "Codelab at GDG DevFest Karachi 2019",
      slides_url: "https://bit.ly/yashwantpatel-slides",
      event_url: "https://www.facebook.com/events/2339906106275053/"
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY",

  // Please Provide with Your Podcast embeded Link
  podcast: [
    "https://anchor.fm/codevcast/embed/episodes/DevStory---Yashwant-Patel-e9givv/a-a15itvo"
  ],
  display: false // Set false to hide this section, defaults to true
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",

  // Please Provide with Your Podcast embeded Link
  display: true // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Discuss a project or just want to say hi? My Inbox is open for all.",
  number: "+91-9935406772",
  email_address: "yashwantpatel993540@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter", //Replace "twitter" with your twitter username without @
  display: true // Set true to display this section, defaults to false
};

const isHireable = false; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
